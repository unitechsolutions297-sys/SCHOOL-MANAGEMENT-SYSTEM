'use client';

import { useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Form, FormGroup, Input, Select } from '../components/Form';
import { Table, TableRow, TableCell } from '../components/Table';
import { Alert } from '../components/Alert';

interface Attendance {
  id: string;
  student: { id: string; name: string };
  course: { id: string; name: string };
  date: string;
  status: string;
}

interface Student {
  id: string;
  name: string;
}

interface Course {
  id: string;
  name: string;
}

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    studentId: '',
    courseId: '',
    date: '',
    status: 'Present',
  });

  useEffect(() => {
    fetchAttendance();
    fetchStudents();
    fetchCourses();
  }, []);

  async function fetchAttendance() {
    try {
      setLoading(true);
      const response = await fetch('/api/attendance');
      if (!response.ok) throw new Error('Failed to fetch attendance');
      const data = await response.json();
      setAttendance(data);
    } catch (err) {
      setError('Error loading attendance');
    } finally {
      setLoading(false);
    }
  }

  async function fetchStudents() {
    try {
      const response = await fetch('/api/students');
      if (!response.ok) throw new Error('Failed to fetch students');
      const data = await response.json();
      setStudents(data);
    } catch (err) {
      console.error('Error loading students');
    }
  }

  async function fetchCourses() {
    try {
      const response = await fetch('/api/courses');
      if (!response.ok) throw new Error('Failed to fetch courses');
      const data = await response.json();
      setCourses(data);
    } catch (err) {
      console.error('Error loading courses');
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      let url = '/api/attendance';
      let method = 'POST';

      if (editingId) {
        url = `/api/attendance/${editingId}`;
        method = 'PUT';
      }

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to save attendance');
      
      setSuccess(editingId ? 'Attendance updated successfully' : 'Attendance recorded successfully');
      setIsModalOpen(false);
      setEditingId(null);
      setFormData({ studentId: '', courseId: '', date: '', status: 'Present' });
      fetchAttendance();
    } catch (err) {
      setError('Error saving attendance');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure?')) return;
    try {
      const response = await fetch(`/api/attendance/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete attendance');
      setSuccess('Attendance deleted successfully');
      fetchAttendance();
    } catch (err) {
      setError('Error deleting attendance');
    }
  }

  function openEditModal(att: Attendance) {
    setFormData({
      studentId: att.student.id,
      courseId: att.course.id,
      date: att.date.split('T')[0],
      status: att.status,
    });
    setEditingId(att.id);
    setIsModalOpen(true);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Attendance</h1>
        <Button
          onClick={() => {
            setEditingId(null);
            setFormData({ studentId: '', courseId: '', date: '', status: 'Present' });
            setIsModalOpen(true);
          }}
        >
          + Mark Attendance
        </Button>
      </div>

      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}

      {loading ? (
        <p className="text-center text-gray-600">Loading attendance...</p>
      ) : attendance.length === 0 ? (
        <p className="text-center text-gray-600">No attendance records found</p>
      ) : (
        <div className="bg-white rounded-lg shadow">
          <Table
            headers={['Student', 'Course', 'Date', 'Status', 'Actions']}
          >
            {attendance.map((att) => (
              <TableRow key={att.id}>
                <TableCell>{att.student.name}</TableCell>
                <TableCell>{att.course.name}</TableCell>
                <TableCell>
                  {new Date(att.date).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <span className={`px-3 py-1 rounded-full text-white ${
                    att.status === 'Present' ? 'bg-green-500' :
                    att.status === 'Absent' ? 'bg-red-500' :
                    'bg-yellow-500'
                  }`}>
                    {att.status}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      onClick={() => openEditModal(att)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => handleDelete(att.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </Table>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        title={editingId ? 'Edit Attendance' : 'Mark Attendance'}
        onClose={() => setIsModalOpen(false)}
      >
        <Form onSubmit={handleSubmit}>
          <FormGroup label="Student">
            <Select
              value={formData.studentId}
              onChange={(e) =>
                setFormData({ ...formData, studentId: e.target.value })
              }
              options={students.map((s) => ({ value: s.id, label: s.name }))}
              required
            />
          </FormGroup>
          <FormGroup label="Course">
            <Select
              value={formData.courseId}
              onChange={(e) =>
                setFormData({ ...formData, courseId: e.target.value })
              }
              options={courses.map((c) => ({ value: c.id, label: c.name }))}
              required
            />
          </FormGroup>
          <FormGroup label="Date">
            <Input
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              required
            />
          </FormGroup>
          <FormGroup label="Status">
            <Select
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value })
              }
              options={[
                { value: 'Present', label: 'Present' },
                { value: 'Absent', label: 'Absent' },
                { value: 'Late', label: 'Late' },
              ]}
              required
            />
          </FormGroup>
          <div className="flex gap-3 mt-6">
            <Button type="submit">
              {editingId ? 'Update' : 'Record'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
}
