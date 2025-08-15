"use client"

import type React from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Mail, Calendar, BookOpen, Award, Github, ExternalLink } from 'lucide-react'
import type { User } from "@/lib/auth"

interface BatchProfileModalProps {
  isOpen: boolean
  onClose: () => void
  user: User
}

export function BatchProfileModal({ isOpen, onClose, user }: BatchProfileModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-5xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">Member Profile</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Profile Header */}
          <div className="flex items-center gap-6">
            <img
              src={user.avatar || "/placeholder.svg?height=96&width=96&query=avatar"}
              alt={user.name}
              className="w-24 h-24 rounded-full object-cover"
            />
            <div>
              <h3 className="text-3xl font-bold text-gray-800">{user.name}</h3>
              <p className="text-gray-600 flex items-center mt-1">
                <Mail className="h-4 w-4 mr-2" />
                {user.email}
              </p>
              <p className="text-gray-600 flex items-center mt-1">
                <Calendar className="h-4 w-4 mr-2" />
                Joined {new Date(user.joinDate).toLocaleDateString()}
              </p>
              <div className="mt-2 flex gap-2 items-center">
                <Badge variant="outline" className="capitalize">
                  {user.role}
                </Badge>
                {user.department && (
                  <Badge variant="secondary" className="capitalize">
                    {user.department}
                  </Badge>
                )}
              </div>
            </div>
          </div>

          {/* Batch Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BookOpen className="h-5 w-5 mr-2" />
                Batch Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-700">Batch</h4>
                  <p className="text-gray-600">{user.batch}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700">Program</h4>
                  <p className="text-gray-600">{user.program}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* About */}
          {user.bio && (
            <Card>
              <CardHeader>
                <CardTitle>About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">{user.bio}</p>
              </CardContent>
            </Card>
          )}

          {/* Skills */}
          {user.skills?.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {user.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Projects */}
          {user.projects?.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {user.projects.map((project) => (
                    <div key={project.id} className="border rounded-lg p-4">
                      <img
                        src={project.imageUrl || "/placeholder.svg?height=128&width=224&query=project"}
                        alt={project.title}
                        className="w-full h-32 object-cover rounded mb-3"
                      />
                      <h4 className="font-semibold mb-2">{project.title}</h4>
                      <p className="text-sm text-gray-600 mb-3">{project.description}</p>
                      {project.technologies?.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-3">
                          {project.technologies.map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      )}
                      <div className="flex flex-wrap gap-2">
                        {project.githubUrl && (
                          <Button asChild variant="outline" size="sm">
                            <a href={project.githubUrl} target="_blank" rel="noreferrer">
                              <Github className="h-4 w-4 mr-2" />
                              GitHub
                            </a>
                          </Button>
                        )}
                        {project.liveUrl && (
                          <Button asChild variant="outline" size="sm">
                            <a href={project.liveUrl} target="_blank" rel="noreferrer">
                              <ExternalLink className="h-4 w-4 mr-2" />
                              Live
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Achievements */}
          {user.achievements && user.achievements.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="h-5 w-5 mr-2" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {user.achievements.map((a) => (
                  <div key={a.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h4 className="font-semibold">{a.title}</h4>
                        <p className="text-sm text-gray-600">
                          {a.organization} • {a.date}
                        </p>
                      </div>
                      <Badge variant="secondary" className="capitalize">
                        {a.type}
                      </Badge>
                    </div>
                    {a.description && <p className="text-sm text-gray-700 mt-2">{a.description}</p>}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
