'use client';

import { useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Form, FormGroup, Input, Select } from '../components/Form';
import { Table, TableRow, TableCell } from '../components/Table';
import { Alert } from '../components/Alert';

interface Course {
  id: string;
  name: string;
  description: string;
  teacher: { id: string; name: string };
  createdAt: string;
}

interface Teacher {
  id: string;
  name: string;
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    teacherId: '',
  });

  useEffect(() => {
    fetchCourses();
    fetchTeachers();
  }, []);

  async function fetchCourses() {
    try {
      setLoading(true);
      const response = await fetch('/api/courses');
      if (!response.ok) throw new Error('Failed to fetch courses');
      const data = await response.json();
      setCourses(data);
    } catch (err) {
      setError('Error loading courses');
    } finally {
      setLoading(false);
    }
  }

  async function fetchTeachers() {
    try {
      const response = await fetch('/api/teachers');
      if (!response.ok) throw new Error('Failed to fetch teachers');
      const data = await response.json();
      setTeachers(data);
    } catch (err) {
      console.error('Error loading teachers');
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const url = editingId ? `/api/courses/${editingId}` : '/api/courses';
      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to save course');
      
      setSuccess(editingId ? 'Course updated successfully' : 'Course created successfully');
      setIsModalOpen(false);
      setEditingId(null);
      setFormData({ name: '', description: '', teacherId: '' });
      fetchCourses();
    } catch (err) {
      setError('Error saving course');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure?')) return;
    try {
      const response = await fetch(`/api/courses/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete course');
      setSuccess('Course deleted successfully');
      fetchCourses();
    } catch (err) {
      setError('Error deleting course');
    }
  }

  function openEditModal(course: Course) {
    setFormData({
      name: course.name,
      description: course.description,
      teacherId: course.teacher.id,
    });
    setEditingId(course.id);
    setIsModalOpen(true);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Courses</h1>
        <Button
          onClick={() => {
            setEditingId(null);
            setFormData({ name: '', description: '', teacherId: '' });
            setIsModalOpen(true);
          }}
        >
          + Add Course
        </Button>
      </div>

      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}

      {loading ? (
        <p className="text-center text-gray-600">Loading courses...</p>
      ) : courses.length === 0 ? (
        <p className="text-center text-gray-600">No courses found</p>
      ) : (
        <div className="bg-white rounded-lg shadow">
          <Table
            headers={['Name', 'Description', 'Teacher', 'Actions']}
          >
            {courses.map((course) => (
              <TableRow key={course.id}>
                <TableCell>{course.name}</TableCell>
                <TableCell>{course.description}</TableCell>
                <TableCell>{course.teacher.name}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      onClick={() => openEditModal(course)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => handleDelete(course.id)}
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
        title={editingId ? 'Edit Course' : 'Add Course'}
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
          <FormGroup label="Description">
            <Input
              type="text"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              required
            />
          </FormGroup>
          <FormGroup label="Teacher">
            <Select
              value={formData.teacherId}
              onChange={(e) =>
                setFormData({ ...formData, teacherId: e.target.value })
              }
              options={teachers.map((t) => ({ value: t.id, label: t.name }))}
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
