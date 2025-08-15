"use client"

import { useRef, useState } from "react"
import { useAuth, type User, type Project, type Achievement } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Save, Upload, Pencil, Trash2 } from 'lucide-react'

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export default function ProfileManager() {
  const { user } = useAuth()
  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16 text-center text-gray-600">
        Please log in to manage your profile.
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <div className="rounded-2xl p-6 text-white shadow" style={{ background: "linear-gradient(90deg, #2563EB 0%, #7C3AED 100%)" }}>
        <div className="flex items-center gap-4">
          <img
            src={user.avatar || "/placeholder.svg?height=64&width=64&query=user-avatar"}
            alt={user.name}
            className="h-14 w-14 rounded-full object-cover ring-2 ring-white/70"
          />
          <div>
            <h1 className="text-2xl font-bold">Profile Settings</h1>
            <p className="text-white/90">Manage your personal info, projects, achievements, and security</p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="grid grid-cols-4 w-full bg-gray-100 rounded-xl">
          <TabsTrigger value="personal">Personal</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="mt-6">
          <PersonalForm />
        </TabsContent>

        <TabsContent value="projects" className="mt-6">
          <ProjectsManager />
        </TabsContent>

        <TabsContent value="achievements" className="mt-6">
          <AchievementsManager />
        </TabsContent>

        <TabsContent value="security" className="mt-6">
          <SecurityForm />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function PersonalForm() {
  const { user, updateUser, updateAvatar } = useAuth()
  const avatarInputRef = useRef<HTMLInputElement | null>(null)
  const [form, setForm] = useState<Partial<User>>({
    name: user?.name,
    email: user?.email,
    country: user?.country ?? "",
    university: user?.university ?? "",
    phone: user?.phone ?? "",
    department: user?.department ?? "",
    instagram: user?.instagram ?? "",
    linkedin: user?.linkedin ?? "",
    studentId: user?.studentId ?? "",
    birthday: user?.birthday ?? "",
    bio: user?.bio ?? "",
  })

  if (!user) return null

  const save = () => {
    updateUser(form)
  }

  const onAvatarPick = async (file?: File) => {
    if (!file) return
    const dataUrl = await fileToDataUrl(file)
    updateAvatar(dataUrl)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-semibold mb-2">Profile Photo</h4>
            <p className="text-sm text-gray-600 mb-4">This photo appears in the header and across the platform.</p>
            <div className="flex items-center gap-4">
              <img
                src={user.avatar || "/placeholder.svg?height=96&width=96&query=avatar"}
                alt="avatar"
                className="h-24 w-24 rounded-full object-cover border"
              />
              <div className="space-y-2">
                <Input ref={avatarInputRef} type="file" accept="image/*" onChange={(e) => onAvatarPick(e.target.files?.[0])} />
                <p className="text-xs text-gray-500">PNG, JPG up to ~2MB.</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <h4 className="font-semibold mb-2">Required</h4>
              </div>
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={form.name ?? ""} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" value={form.email ?? ""} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
              </div>
              <div>
                <Label htmlFor="country">Country</Label>
                <Input id="country" value={form.country ?? ""} onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))} />
              </div>
              <div>
                <Label htmlFor="university">University</Label>
                <Input
                  id="university"
                  value={form.university ?? ""}
                  onChange={(e) => setForm((f) => ({ ...f, university: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" value={form.phone ?? ""} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
              </div>

              <div className="md:col-span-2 mt-2">
                <h4 className="font-semibold mb-2">Optional</h4>
              </div>
              <div>
                <Label htmlFor="department">Department</Label>
                <Input
                  id="department"
                  value={form.department ?? ""}
                  onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="instagram">Instagram Username</Label>
                <Input
                  id="instagram"
                  value={form.instagram ?? ""}
                  onChange={(e) => setForm((f) => ({ ...f, instagram: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="linkedin">LinkedIn</Label>
                <Input
                  id="linkedin"
                  value={form.linkedin ?? ""}
                  onChange={(e) => setForm((f) => ({ ...f, linkedin: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="studentId">Student ID</Label>
                <Input
                  id="studentId"
                  value={form.studentId ?? ""}
                  onChange={(e) => setForm((f) => ({ ...f, studentId: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="birthday">Birthday</Label>
                <Input
                  id="birthday"
                  type="date"
                  value={form.birthday ?? ""}
                  onChange={(e) => setForm((f) => ({ ...f, birthday: e.target.value }))}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="bio">Short bio</Label>
                <Textarea id="bio" rows={4} value={form.bio ?? ""} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button onClick={save} className="bg-blue-600 hover:bg-blue-700">
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function ProjectsManager() {
  const { user, addProject, updateProject, deleteProject } = useAuth()
  const empty: Omit<Project, "id"> = {
    title: "",
    description: "",
    imageUrl: "",
    technologies: [],
    githubUrl: "",
    liveUrl: "",
  }
  const [draft, setDraft] = useState<Omit<Project, "id">>(empty)
  const [editingId, setEditingId] = useState<string | null>(null)

  if (!user) return null

  const handleImage = async (file?: File) => {
    if (!file) return
    const dataUrl = await fileToDataUrl(file)
    setDraft((d) => ({ ...d, imageUrl: dataUrl }))
  }

  const save = () => {
    const normalized: Omit<Project, "id"> = {
      ...draft,
      technologies: Array.isArray(draft.technologies)
        ? draft.technologies
        : String(draft.technologies)
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
    }
    if (editingId) updateProject(editingId, normalized)
    else addProject(normalized)
    setDraft(empty)
    setEditingId(null)
  }

  const startEdit = (p: Project) => {
    setDraft({
      title: p.title,
      description: p.description,
      imageUrl: p.imageUrl,
      technologies: p.technologies,
      githubUrl: p.githubUrl,
      liveUrl: p.liveUrl,
    })
    setEditingId(p.id)
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>{editingId ? "Edit Project" : "Add Project"}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Title</Label>
            <Input value={draft.title} onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))} />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea value={draft.description} onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))} />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>GitHub URL</Label>
              <Input value={draft.githubUrl ?? ""} onChange={(e) => setDraft((d) => ({ ...d, githubUrl: e.target.value }))} />
            </div>
            <div>
              <Label>Live Demo URL</Label>
              <Input value={draft.liveUrl ?? ""} onChange={(e) => setDraft((d) => ({ ...d, liveUrl: e.target.value }))} />
            </div>
          </div>
          <div>
            <Label>Technologies (comma separated)</Label>
            <Input
              value={Array.isArray(draft.technologies) ? draft.technologies.join(", ") : (draft.technologies as unknown as string)}
              onChange={(e) => setDraft((d) => ({ ...d, technologies: e.target.value as unknown as string[] }))}
            />
          </div>
          <div className="flex items-center gap-3">
            <Label className="shrink-0">Image</Label>
            <Input type="file" accept="image/*" onChange={(e) => handleImage(e.target.files?.[0])} />
            {draft.imageUrl && (
              <img src={draft.imageUrl || "/placeholder.svg?height=48&width=48&query=preview"} alt="preview" className="h-12 w-12 rounded object-cover border" />
            )}
          </div>
          <div className="flex gap-3">
            <Button onClick={save} className="bg-blue-600 hover:bg-blue-700">
              <Save className="h-4 w-4 mr-2" />
              {editingId ? "Update" : "Add"} Project
            </Button>
            {editingId && (
              <Button
                variant="outline"
                onClick={() => {
                  setEditingId(null)
                  setDraft(empty)
                }}
              >
                Cancel
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Projects ({user.projects?.length ?? 0})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
                      {user.projects?.length === 0 && <p className="text-sm text-gray-600">No projects yet.</p>}
          {user.projects.map((p) => (
            <div key={p.id} className="border rounded-lg p-4 flex items-start gap-4">
              <img src={p.imageUrl || "/abstract-project-blueprint.png"} alt={p.title} className="h-16 w-24 rounded object-cover border" />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold">{p.title}</h4>
                  <div className="flex gap-2">
                    <Button size="icon" variant="outline" onClick={() => startEdit(p)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="destructive" onClick={() => deleteProject(p.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-1">{p.description}</p>
                {p.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {p.technologies.map((t) => (
                      <Badge key={t} variant="secondary" className="text-xs">
                        {t}
                      </Badge>
                    ))}
                  </div>
                )}
                <div className="flex gap-3 mt-3">
                  {p.githubUrl && (
                    <a href={p.githubUrl} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline text-sm">
                      GitHub
                    </a>
                  )}
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline text-sm">
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

function AchievementsManager() {
  const { user, addAchievement, updateAchievement, deleteAchievement } = useAuth()
  const empty: Omit<Achievement, "id"> = {
    title: "",
    description: "",
    organization: "",
    type: "job",
    date: new Date().toISOString().slice(0, 10),
  }
  const [draft, setDraft] = useState<Omit<Achievement, "id">>(empty)
  const [editingId, setEditingId] = useState<string | null>(null)

  if (!user) return null

  const save = () => {
    if (editingId) updateAchievement(editingId, draft)
    else addAchievement(draft)
    setDraft(empty)
    setEditingId(null)
  }

  const startEdit = (a: Achievement) => {
    setDraft({
      title: a.title,
      description: a.description,
      organization: a.organization,
      type: a.type,
      date: a.date,
    })
    setEditingId(a.id)
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>{editingId ? "Edit Achievement" : "Add Achievement"}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Title</Label>
            <Input value={draft.title} onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))} />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea value={draft.description} onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))} />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>Organization / Where</Label>
              <Input value={draft.organization} onChange={(e) => setDraft((d) => ({ ...d, organization: e.target.value }))} />
            </div>
            <div>
              <Label>Type</Label>
              <select
                className="w-full rounded-md border px-3 py-2"
                value={draft.type}
                onChange={(e) => setDraft((d) => ({ ...d, type: e.target.value as Achievement["type"] }))}
              >
                <option value="job">Job Placement</option>
                <option value="internship">Internship</option>
                <option value="award">Award</option>
                <option value="scholarship">Scholarship</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <div>
            <Label>Date</Label>
            <Input type="date" value={draft.date} onChange={(e) => setDraft((d) => ({ ...d, date: e.target.value }))} />
          </div>
          <div className="flex gap-3">
            <Button onClick={save} className="bg-blue-600 hover:bg-blue-700">
              <Save className="h-4 w-4 mr-2" />
              {editingId ? "Update" : "Add"} Achievement
            </Button>
            {editingId && (
              <Button
                variant="outline"
                onClick={() => {
                  setEditingId(null)
                  setDraft(empty)
                }}
              >
                Cancel
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Achievements ({user.achievements?.length ?? 0})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {(user.achievements?.length ?? 0) === 0 && <p className="text-sm text-gray-600">No achievements yet.</p>}
          {user.achievements?.map((a) => (
            <div key={a.id} className="border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold">{a.title}</h4>
                  <p className="text-sm text-gray-600">
                    {a.organization} • {a.date}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button size="icon" variant="outline" onClick={() => startEdit(a)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="destructive" onClick={() => deleteAchievement(a.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <p className="text-sm text-gray-700 mt-2">{a.description}</p>
              <div className="mt-2">
                <Badge variant="secondary" className="text-xs capitalize">
                  {a.type}
                </Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

function SecurityForm() {
  const { updatePassword } = useAuth()
  const [current, setCurrent] = useState("")
  const [next, setNext] = useState("")
  const [saving, setSaving] = useState(false)

  const save = async () => {
    if (next.length < 6) {
      alert("Password must be at least 6 characters.")
      return
    }
    setSaving(true)
    try {
      await updatePassword(next)
      setCurrent("")
      setNext("")
      alert("Password updated (demo).")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Security</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label>Current Password</Label>
            <Input type="password" value={current} onChange={(e) => setCurrent(e.target.value)} />
          </div>
          <div>
            <Label>New Password</Label>
            <Input type="password" value={next} onChange={(e) => setNext(e.target.value)} />
          </div>
        </div>
        <Button onClick={save} disabled={saving} className="bg-blue-600 hover:bg-blue-700">
          <Upload className="h-4 w-4 mr-2" />
          {saving ? "Saving..." : "Update Password"}
        </Button>
      </CardContent>
    </Card>
  )
}
