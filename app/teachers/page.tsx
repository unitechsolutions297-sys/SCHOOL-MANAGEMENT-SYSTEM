'use client';

import { useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Form, FormGroup, Input } from '../components/Form';
import { Table, TableRow, TableCell } from '../components/Table';
import { Alert } from '../components/Alert';

interface Teacher {
  id: string;
  name: string;
  email: string;
  subject: string;
  createdAt: string;
}

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
  });

  useEffect(() => {
    fetchTeachers();
  }, []);

  async function fetchTeachers() {
    try {
      setLoading(true);
      const response = await fetch('/api/teachers');
      if (!response.ok) throw new Error('Failed to fetch teachers');
      const data = await response.json();
      setTeachers(data);
    } catch (err) {
      setError('Error loading teachers');
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const url = editingId ? `/api/teachers/${editingId}` : '/api/teachers';
      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to save teacher');
      
      setSuccess(editingId ? 'Teacher updated successfully' : 'Teacher created successfully');
      setIsModalOpen(false);
      setEditingId(null);
      setFormData({ name: '', email: '', subject: '' });
      fetchTeachers();
    } catch (err) {
      setError('Error saving teacher');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure?')) return;
    try {
      const response = await fetch(`/api/teachers/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete teacher');
      setSuccess('Teacher deleted successfully');
      fetchTeachers();
    } catch (err) {
      setError('Error deleting teacher');
    }
  }

  function openEditModal(teacher: Teacher) {
    setFormData({
      name: teacher.name,
      email: teacher.email,
      subject: teacher.subject,
    });
    setEditingId(teacher.id);
    setIsModalOpen(true);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Teachers</h1>
        <Button
          onClick={() => {
            setEditingId(null);
            setFormData({ name: '', email: '', subject: '' });
            setIsModalOpen(true);
          }}
        >
          + Add Teacher
        </Button>
      </div>

      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}

      {loading ? (
        <p className="text-center text-gray-600">Loading teachers...</p>
      ) : teachers.length === 0 ? (
        <p className="text-center text-gray-600">No teachers found</p>
      ) : (
        <div className="bg-white rounded-lg shadow">
          <Table
            headers={['Name', 'Email', 'Subject', 'Actions']}
          >
            {teachers.map((teacher) => (
              <TableRow key={teacher.id}>
                <TableCell>{teacher.name}</TableCell>
                <TableCell>{teacher.email}</TableCell>
                <TableCell>{teacher.subject}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      onClick={() => openEditModal(teacher)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => handleDelete(teacher.id)}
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
        title={editingId ? 'Edit Teacher' : 'Add Teacher'}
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
          <FormGroup label="Subject">
            <Input
              type="text"
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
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
