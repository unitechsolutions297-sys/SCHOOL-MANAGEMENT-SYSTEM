'use client';

import { useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Form, FormGroup, Input, Select } from '../components/Form';
import { Table, TableRow, TableCell } from '../components/Table';
import { Alert } from '../components/Alert';

interface Grade {
  id: string;
  student: { id: string; name: string };
  course: { id: string; name: string };
  score: number;
  grade: string;
}

interface Student {
  id: string;
  name: string;
}

interface Course {
  id: string;
  name: string;
}

export default function GradesPage() {
  const [grades, setGrades] = useState<Grade[]>([]);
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
    score: '',
    grade: '',
  });

  useEffect(() => {
    fetchGrades();
    fetchStudents();
    fetchCourses();
  }, []);

  async function fetchGrades() {
    try {
      setLoading(true);
      const response = await fetch('/api/grades');
      if (!response.ok) throw new Error('Failed to fetch grades');
      const data = await response.json();
      setGrades(data);
    } catch (err) {
      setError('Error loading grades');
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
      const url = editingId ? `/api/grades/${editingId}` : '/api/grades';
      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          score: parseFloat(formData.score),
        }),
      });

      if (!response.ok) throw new Error('Failed to save grade');
      
      setSuccess(editingId ? 'Grade updated successfully' : 'Grade assigned successfully');
      setIsModalOpen(false);
      setEditingId(null);
      setFormData({ studentId: '', courseId: '', score: '', grade: '' });
      fetchGrades();
    } catch (err) {
      setError('Error saving grade');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure?')) return;
    try {
      const response = await fetch(`/api/grades/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete grade');
      setSuccess('Grade deleted successfully');
      fetchGrades();
    } catch (err) {
      setError('Error deleting grade');
    }
  }

  function openEditModal(grade: Grade) {
    setFormData({
      studentId: grade.student.id,
      courseId: grade.course.id,
      score: grade.score.toString(),
      grade: grade.grade,
    });
    setEditingId(grade.id);
    setIsModalOpen(true);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Grades</h1>
        <Button
          onClick={() => {
            setEditingId(null);
            setFormData({ studentId: '', courseId: '', score: '', grade: '' });
            setIsModalOpen(true);
          }}
        >
          + Assign Grade
        </Button>
      </div>

      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}

      {loading ? (
        <p className="text-center text-gray-600">Loading grades...</p>
      ) : grades.length === 0 ? (
        <p className="text-center text-gray-600">No grades found</p>
      ) : (
        <div className="bg-white rounded-lg shadow">
          <Table
            headers={['Student', 'Course', 'Score', 'Grade', 'Actions']}
          >
            {grades.map((grade) => (
              <TableRow key={grade.id}>
                <TableCell>{grade.student.name}</TableCell>
                <TableCell>{grade.course.name}</TableCell>
                <TableCell>{grade.score}</TableCell>
                <TableCell>
                  <span className="font-semibold">{grade.grade}</span>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      onClick={() => openEditModal(grade)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => handleDelete(grade.id)}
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
        title={editingId ? 'Edit Grade' : 'Assign Grade'}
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
          <FormGroup label="Score">
            <Input
              type="number"
              min="0"
              max="100"
              step="0.5"
              value={formData.score}
              onChange={(e) =>
                setFormData({ ...formData, score: e.target.value })
              }
              required
            />
          </FormGroup>
          <FormGroup label="Grade (optional)">
            <Select
              value={formData.grade}
              onChange={(e) =>
                setFormData({ ...formData, grade: e.target.value })
              }
              options={[
                { value: '', label: 'Auto-calculate' },
                { value: 'A', label: 'A (90-100)' },
                { value: 'B', label: 'B (80-89)' },
                { value: 'C', label: 'C (70-79)' },
                { value: 'D', label: 'D (60-69)' },
                { value: 'F', label: 'F (Below 60)' },
              ]}
            />
          </FormGroup>
          <div className="flex gap-3 mt-6">
            <Button type="submit">
              {editingId ? 'Update' : 'Assign'}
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
