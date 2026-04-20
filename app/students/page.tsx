'use client';

import { useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Form, FormGroup, Input } from '../components/Form';
import { Table, TableRow, TableCell } from '../components/Table';
import { Alert } from '../components/Alert';

interface Student {
  id: string;
  name: string;
  email: string;
  dateOfBirth: string;
  gradeLevel: string;
  createdAt: string;
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    dateOfBirth: '',
    gradeLevel: '',
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    try {
      setLoading(true);
      const response = await fetch('/api/students');
      if (!response.ok) throw new Error('Failed to fetch students');
      const data = await response.json();
      setStudents(data);
    } catch (err) {
      setError('Error loading students');
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const url = editingId ? `/api/students/${editingId}` : '/api/students';
      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to save student');
      
      setSuccess(editingId ? 'Student updated successfully' : 'Student created successfully');
      setIsModalOpen(false);
      setEditingId(null);
      setFormData({ name: '', email: '', dateOfBirth: '', gradeLevel: '' });
      fetchStudents();
    } catch (err) {
      setError('Error saving student');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure?')) return;
    try {
      const response = await fetch(`/api/students/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete student');
      setSuccess('Student deleted successfully');
      fetchStudents();
    } catch (err) {
      setError('Error deleting student');
    }
  }

  function openEditModal(student: Student) {
    setFormData({
      name: student.name,
      email: student.email,
      dateOfBirth: student.dateOfBirth.split('T')[0],
      gradeLevel: student.gradeLevel,
    });
    setEditingId(student.id);
    setIsModalOpen(true);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Students</h1>
        <Button
          onClick={() => {
            setEditingId(null);
            setFormData({ name: '', email: '', dateOfBirth: '', gradeLevel: '' });
            setIsModalOpen(true);
          }}
        >
          + Add Student
        </Button>
      </div>

      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}

      {loading ? (
        <p className="text-center text-gray-600">Loading students...</p>
      ) : students.length === 0 ? (
        <p className="text-center text-gray-600">No students found</p>
      ) : (
        <div className="bg-white rounded-lg shadow">
          <Table
            headers={['Name', 'Email', 'Date of Birth', 'Grade Level', 'Actions']}
          >
            {students.map((student) => (
              <TableRow key={student.id}>
                <TableCell>{student.name}</TableCell>
                <TableCell>{student.email}</TableCell>
                <TableCell>
                  {new Date(student.dateOfBirth).toLocaleDateString()}
                </TableCell>
                <TableCell>{student.gradeLevel}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      onClick={() => openEditModal(student)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => handleDelete(student.id)}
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
        title={editingId ? 'Edit Student' : 'Add Student'}
        onClose={() => setIsModalOpen(false)}
      >
        <Form onSubmit={handleSubmit}>
          <FormGroup label="Name">
            <Input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
          </FormGroup>
          <FormGroup label="Email">
            <Input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />
          </FormGroup>
          <FormGroup label="Date of Birth">
            <Input
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) =>
                setFormData({ ...formData, dateOfBirth: e.target.value })
              }
              required
            />
          </FormGroup>
          <FormGroup label="Grade Level">
            <Input
              type="text"
              value={formData.gradeLevel}
              onChange={(e) =>
                setFormData({ ...formData, gradeLevel: e.target.value })
              }
              required
            />
          </FormGroup>
          <div className="flex gap-3 mt-6">
            <Button type="submit">
              {editingId ? 'Update' : 'Create'}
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
