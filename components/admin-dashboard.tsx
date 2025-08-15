"use client"

import { useState, useMemo } from "react"
import { useAuth, type User } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Users, Search, Edit, Trash2, UserPlus, GraduationCap, BookOpen, Award, X, Save, Eye } from "lucide-react"

interface StudentFormData {
  name: string
  email: string
  batch: string
  program: string
  department: string
  role: "student" | "alumni" | "admin" // Add admin option
  country: string
  university: string
  phone: string
  bio: string
  skills: string
}

export function AdminDashboard() {
  const { user, getAllUsers, addStudent, updateStudent, deleteStudent } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedBatch, setSelectedBatch] = useState<string>("all")
  const [selectedDepartment, setSelectedDepartment] = useState<string>("all")
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState<User | null>(null)
  const [formData, setFormData] = useState<StudentFormData>({
    name: "",
    email: "",
    batch: "",
    program: "",
    department: "",
    role: "student",
    country: "Ethiopia",
    university: "INSA Academy",
    phone: "",
    bio: "",
    skills: "",
  })

  const allUsers = getAllUsers() || []
  const allStudents = allUsers // Return all users including admins for admin dashboard

  // Get unique batches and departments
  const batches = useMemo(() => {
    if (!allStudents || allStudents.length === 0) return []
    const batchSet = new Set(allStudents.map((s) => s.batch))
    return Array.from(batchSet).sort()
  }, [allStudents])

  const departments = useMemo(() => {
    if (!allStudents || allStudents.length === 0) return []
    const deptSet = new Set(allStudents.map((s) => s.department).filter(Boolean))
    return Array.from(deptSet).sort()
  }, [allStudents])

  // Filter students
  const filteredStudents = useMemo(() => {
    return allStudents.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.batch.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.program.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesBatch = selectedBatch === "all" || student.batch === selectedBatch
      const matchesDepartment = selectedDepartment === "all" || student.department === selectedDepartment

      return matchesSearch && matchesBatch && matchesDepartment
    })
  }, [allStudents, searchQuery, selectedBatch, selectedDepartment])

  // Statistics
  const stats = useMemo(() => {
    const totalStudents = allStudents.length
    const totalBatches = batches.length
    const totalDepartments = departments.length
    const activeStudents = allStudents.filter((s) => s.role === "student").length
    const alumni = allStudents.filter((s) => s.role === "alumni").length

    return {
      totalStudents,
      totalBatches,
      totalDepartments,
      activeStudents,
      alumni,
    }
  }, [allStudents, batches, departments])

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      batch: "",
      program: "",
      department: "",
      role: "student",
      country: "Ethiopia",
      university: "INSA Academy",
      phone: "",
      bio: "",
      skills: "",
    })
  }

  const handleAddStudent = () => {
    if (!formData.name || !formData.email) return

    const skillsArray = formData.skills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)

    // For admin users, set appropriate defaults
    const userData = {
      name: formData.name,
      email: formData.email,
      batch: formData.role === "admin" ? "Admin" : formData.batch,
      program: formData.role === "admin" ? "System Administration" : formData.program,
      department: formData.role === "admin" ? "Administration" : formData.department,
      role: formData.role,
      country: formData.country,
      university: formData.university,
      phone: formData.phone,
      bio: formData.bio,
      skills:
        formData.role === "admin"
          ? ["System Administration", "User Management", "Platform Management", ...skillsArray]
          : skillsArray,
    }

    addStudent(userData)
    resetForm()
    setShowAddModal(false)
  }

  const handleEditStudent = () => {
    if (!selectedStudent || !formData.name || !formData.email || !formData.batch) return

    const skillsArray = formData.skills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)

    updateStudent(selectedStudent.id, {
      name: formData.name,
      email: formData.email,
      batch: formData.batch,
      program: formData.program,
      department: formData.department,
      role: formData.role,
      country: formData.country,
      university: formData.university,
      phone: formData.phone,
      bio: formData.bio,
      skills: skillsArray,
    })

    resetForm()
    setShowEditModal(false)
    setSelectedStudent(null)
  }

  const handleDeleteStudent = (studentId: string) => {
    // Prevent deleting the currently logged-in admin
    if (studentId === user?.id) {
      alert("You cannot delete your own admin account.")
      return
    }

    if (confirm("Are you sure you want to delete this user?")) {
      deleteStudent(studentId)
    }
  }

  const openEditModal = (student: User) => {
    setSelectedStudent(student)
    setFormData({
      name: student.name,
      email: student.email,
      batch: student.batch,
      program: student.program,
      department: student.department || "",
      role: student.role as "student" | "alumni" | "admin",
      country: student.country || "Ethiopia",
      university: student.university || "INSA Academy",
      phone: student.phone || "",
      bio: student.bio || "",
      skills: student.skills.join(", "),
    })
    setShowEditModal(true)
  }

  const openViewModal = (student: User) => {
    setSelectedStudent(student)
    setShowViewModal(true)
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <h2 className="text-xl font-bold text-red-600 mb-2">Access Denied</h2>
            <p className="text-gray-600">You don't have permission to access the admin dashboard.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage students, batches, and platform settings</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalStudents}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Students</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeStudents}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Alumni</CardTitle>
              <GraduationCap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.alumni}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Batches</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalBatches}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Departments</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalDepartments}</div>
            </CardContent>
          </Card>
        </div>

        {/* Controls */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Student Management</CardTitle>
              <Button onClick={() => setShowAddModal(true)} className="bg-blue-600 hover:bg-blue-700">
                <UserPlus className="h-4 w-4 mr-2" />
                Add Student
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search students by name, email, batch, or program..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="batch-filter">Filter by Batch</Label>
                <select
                  id="batch-filter"
                  value={selectedBatch}
                  onChange={(e) => setSelectedBatch(e.target.value)}
                  className="w-full mt-1 rounded-md border border-gray-300 px-3 py-2"
                >
                  <option value="all">All Batches</option>
                  {batches.map((batch) => (
                    <option key={batch} value={batch}>
                      {batch}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="dept-filter">Filter by Department</Label>
                <select
                  id="dept-filter"
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="w-full mt-1 rounded-md border border-gray-300 px-3 py-2"
                >
                  <option value="all">All Departments</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Students Table */}
        <Card>
          <CardHeader>
            <CardTitle>Students ({filteredStudents.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {filteredStudents.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>No students found matching your criteria.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Student</th>
                      <th className="text-left py-3 px-4">Batch</th>
                      <th className="text-left py-3 px-4">Program</th>
                      <th className="text-left py-3 px-4">Department</th>
                      <th className="text-left py-3 px-4">Role</th>
                      <th className="text-left py-3 px-4">Join Date</th>
                      <th className="text-left py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((student) => (
                      <tr key={student.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <img
                              src={student.avatar || "/placeholder.svg?height=40&width=40&query=user"}
                              alt={student.name}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            <div>
                              <p className="font-semibold">{student.name}</p>
                              <p className="text-sm text-gray-600">{student.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <Badge variant="outline" className="text-xs">
                            {student.batch}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-sm">{student.program}</td>
                        <td className="py-3 px-4 text-sm">{student.department || "—"}</td>
                        <td className="py-3 px-4">
                          <Badge
                            variant={
                              student.role === "admin"
                                ? "destructive"
                                : student.role === "student"
                                  ? "default"
                                  : "secondary"
                            }
                            className="capitalize"
                          >
                            {student.role === "admin" ? "Admin" : student.role}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-sm">{new Date(student.joinDate).toLocaleDateString()}</td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline" onClick={() => openViewModal(student)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => openEditModal(student)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="destructive" onClick={() => handleDeleteStudent(student.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-xl font-bold">Add New User</h2>
              <button onClick={() => setShowAddModal(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john.doe@student.insa.gov.et"
                  />
                </div>
                <div>
                  <Label htmlFor="batch">Batch *</Label>
                  <Input
                    id="batch"
                    value={formData.batch}
                    onChange={(e) => setFormData({ ...formData, batch: e.target.value })}
                    placeholder="Cyber Security Batch 2024-A"
                  />
                </div>
                <div>
                  <Label htmlFor="program">Program</Label>
                  <Input
                    id="program"
                    value={formData.program}
                    onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                    placeholder="Cybersecurity Fundamentals"
                  />
                </div>
                <div>
                  <Label htmlFor="department">Department</Label>
                  <Input
                    id="department"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    placeholder="Cybersecurity"
                  />
                </div>
                <div>
                  <Label htmlFor="role">Role</Label>
                  <select
                    id="role"
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value as "student" | "alumni" | "admin" })
                    }
                    className="w-full mt-1 rounded-md border border-gray-300 px-3 py-2"
                  >
                    <option value="student">Student</option>
                    <option value="alumni">Alumni</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    placeholder="Ethiopia"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+251 900 000 000"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="skills">Skills (comma separated)</Label>
                <Input
                  id="skills"
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  placeholder="Python, Network Security, Linux"
                />
              </div>
              <div>
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Brief description about the student..."
                  rows={3}
                />
              </div>
              <div className="flex justify-end space-x-4 pt-4">
                <Button variant="outline" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddStudent} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Student
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Student Modal */}
      {showEditModal && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-xl font-bold">Edit User</h2>
              <button onClick={() => setShowEditModal(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-name">Full Name *</Label>
                  <Input
                    id="edit-name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-email">Email *</Label>
                  <Input
                    id="edit-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-batch">Batch *</Label>
                  <Input
                    id="edit-batch"
                    value={formData.batch}
                    onChange={(e) => setFormData({ ...formData, batch: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-program">Program</Label>
                  <Input
                    id="edit-program"
                    value={formData.program}
                    onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-department">Department</Label>
                  <Input
                    id="edit-department"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-role">Role</Label>
                  <select
                    id="edit-role"
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value as "student" | "alumni" | "admin" })
                    }
                    className="w-full mt-1 rounded-md border border-gray-300 px-3 py-2"
                  >
                    <option value="student">Student</option>
                    <option value="alumni">Alumni</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="edit-country">Country</Label>
                  <Input
                    id="edit-country"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-phone">Phone</Label>
                  <Input
                    id="edit-phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="edit-skills">Skills (comma separated)</Label>
                <Input
                  id="edit-skills"
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-bio">Bio</Label>
                <Textarea
                  id="edit-bio"
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="flex justify-end space-x-4 pt-4">
                <Button variant="outline" onClick={() => setShowEditModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleEditStudent} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Update Student
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Student Modal */}
      {showViewModal && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-xl font-bold">Student Details</h2>
              <button onClick={() => setShowViewModal(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center space-x-4 mb-6">
                <img
                  src={selectedStudent.avatar || "/placeholder.svg?height=80&width=80&query=user"}
                  alt={selectedStudent.name}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-2xl font-bold">{selectedStudent.name}</h3>
                  <p className="text-gray-600">{selectedStudent.email}</p>
                  <Badge
                    variant={selectedStudent.role === "student" ? "default" : "secondary"}
                    className="mt-2 capitalize"
                  >
                    {selectedStudent.role}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Academic Information</h4>
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Batch:</strong> {selectedStudent.batch}
                    </p>
                    <p>
                      <strong>Program:</strong> {selectedStudent.program}
                    </p>
                    <p>
                      <strong>Department:</strong> {selectedStudent.department || "—"}
                    </p>
                    <p>
                      <strong>Join Date:</strong> {new Date(selectedStudent.joinDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Contact Information</h4>
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Country:</strong> {selectedStudent.country || "—"}
                    </p>
                    <p>
                      <strong>University:</strong> {selectedStudent.university || "—"}
                    </p>
                    <p>
                      <strong>Phone:</strong> {selectedStudent.phone || "—"}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <h4 className="font-semibold mb-2">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedStudent.skills.length > 0 ? (
                      selectedStudent.skills.map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500">No skills listed</p>
                    )}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <h4 className="font-semibold mb-2">Bio</h4>
                  <p className="text-sm text-gray-700">{selectedStudent.bio || "No bio available"}</p>
                </div>

                <div className="md:col-span-2">
                  <h4 className="font-semibold mb-2">Progress</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-gray-50 rounded">
                      <div className="text-2xl font-bold text-blue-600">{selectedStudent.progress.totalPoints}</div>
                      <div className="text-sm text-gray-600">Total Points</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded">
                      <div className="text-2xl font-bold text-yellow-600">{selectedStudent.progress.totalStars}</div>
                      <div className="text-sm text-gray-600">Total Stars</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedStudent.progress.completedCourses.length}
                      </div>
                      <div className="text-sm text-gray-600">Completed Courses</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
