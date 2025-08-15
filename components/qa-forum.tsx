"use client"

import type React from "react"

import { useState, useCallback, useMemo } from "react"
import { useAuth, type Question, type Answer, type User } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { QuestionModal } from "./question-modal"
import { AnswerModal } from "./answer-modal"
import { BatchProfileModal } from "./batch-profile-modal"
import { demoQuestions } from "@/lib/demo-qa"
import { getUserById } from "@/lib/demo-data"
import {
  MessageSquare,
  Plus,
  ThumbsUp,
  ThumbsDown,
  CheckCircle,
  Reply,
  UserIcon,
  Calendar,
  Search,
  X,
  Star,
} from "lucide-react"

interface ExtendedQuestion extends Question {
  userVote?: "up" | "down" | null
}

interface ExtendedAnswer extends Answer {
  userVote?: "up" | "down" | null
  replies?: { id: string; content: string; author: { name: string; avatar?: string }; createdAt: string }[]
}

export function QAForum() {
  const { user, awardStars, createQuestionNotification, createAnswerNotification } = useAuth()
  const [showQuestionModal, setShowQuestionModal] = useState(false)
  const [showAnswerModal, setShowAnswerModal] = useState(false)
  const [selectedQuestion, setSelectedQuestion] = useState<ExtendedQuestion | null>(null)
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(new Set())
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyContent, setReplyContent] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [profileUser, setProfileUser] = useState<User | null>(null)
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  // Initialize questions from shared dataset
  const [questions, setQuestions] = useState<ExtendedQuestion[]>(
    demoQuestions.map((q) => ({ ...q, userVote: null })) as ExtendedQuestion[],
  )

  // Filter questions based on search query
  const filteredQuestions = useMemo(() => {
    if (!searchQuery.trim()) return questions
    const query = searchQuery.toLowerCase().trim()
    return questions.filter((question) => {
      if (question.title.toLowerCase().includes(query)) return true
      if (question.content.toLowerCase().includes(query)) return true
      if (question.author.name.toLowerCase().includes(query)) return true
      if (question.tags.some((tag) => tag.toLowerCase().includes(query))) return true
      if (
        question.answers.some(
          (answer) => answer.content.toLowerCase().includes(query) || answer.author.name.toLowerCase().includes(query),
        )
      )
        return true
      return false
    })
  }, [questions, searchQuery])

  const handleAskQuestion = useCallback(
    (questionData: { title: string; content: string; tags: string[] }) => {
      if (!user) return

      const newQuestion: ExtendedQuestion = {
        id: Date.now().toString(),
        title: questionData.title,
        content: questionData.content,
        author: user,
        batch: user.batch,
        tags: questionData.tags,
        answers: [],
        votes: 0,
        createdAt: new Date().toISOString(),
        userVote: null,
      }

      setQuestions((prev) => [newQuestion, ...prev])

      // Award 10 stars for posting a question
      awardStars(10, "posting a question")

      // Create notification for all other users
      createQuestionNotification(questionData.title, user.name, user.avatar)
    },
    [user, awardStars, createQuestionNotification],
  )

  const handleAnswerQuestion = useCallback(
    (content: string) => {
      if (!user || !selectedQuestion) return

      const newAnswer: ExtendedAnswer = {
        id: Date.now().toString(),
        content,
        author: user,
        votes: 0,
        isAccepted: false,
        createdAt: new Date().toISOString(),
        userVote: null,
        replies: [],
      }

      setQuestions((prev) =>
        prev.map((q) => (q.id === selectedQuestion.id ? { ...q, answers: [...q.answers, newAnswer] } : q)),
      )
      setSelectedQuestion(null)

      // Award 5 stars for answering a question
      awardStars(5, "answering a question")

      // Create notification (could notify question author)
      createAnswerNotification(selectedQuestion.title, user.name, user.avatar)
    },
    [user, selectedQuestion, awardStars, createAnswerNotification],
  )

  const handleVote = useCallback((questionId: string, answerId: string | null, voteType: "up" | "down") => {
    setQuestions((prev) =>
      prev.map((question) => {
        if (question.id !== questionId) return question
        if (answerId === null) {
          const current = question.userVote
          const next: "up" | "down" | null = current === voteType ? null : voteType
          let delta = 0
          if (current === "up" && next !== "up") delta -= 1
          if (current === "down" && next !== "down") delta += 1
          if (next === "up" && current !== "up") delta += 1
          if (next === "down" && current !== "down") delta -= 1
          return { ...question, votes: question.votes + delta, userVote: next }
        }
        return {
          ...question,
          answers: question.answers.map((a) => {
            if (a.id !== answerId) return a
            const ex = a as ExtendedAnswer
            const current = ex.userVote
            const next: "up" | "down" | null = current === voteType ? null : voteType
            let delta = 0
            if (current === "up" && next !== "up") delta -= 1
            if (current === "down" && next !== "down") delta += 1
            if (next === "up" && current !== "up") delta += 1
            if (next === "down" && current !== "down") delta -= 1
            return { ...a, votes: a.votes + delta, userVote: next }
          }),
        }
      }),
    )
  }, [])

  const handleReply = useCallback(
    (answerId: string) => {
      if (!replyContent.trim() || !user) return
      const newReply = {
        id: Date.now().toString(),
        content: replyContent.trim(),
        author: { name: user.name, avatar: user.avatar },
        createdAt: new Date().toISOString(),
      }
      setQuestions((prev) =>
        prev.map((question) => ({
          ...question,
          answers: question.answers.map((answer) => {
            if (answer.id !== answerId) return answer
            const ex = answer as ExtendedAnswer
            return { ...ex, replies: [...(ex.replies || []), newReply] }
          }),
        })),
      )
      setReplyContent("")
      setReplyingTo(null)
    },
    [replyContent, user],
  )

  const toggleQuestion = useCallback((qid: string) => {
    setExpandedQuestions((prev) => {
      const n = new Set(prev)
      if (n.has(qid)) n.delete(qid)
      else n.add(qid)
      return n
    })
  }, [])

  const formatDate = useCallback((dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }, [])

  const clearSearch = () => setSearchQuery("")

  const openProfileByAuthorId = (authorId?: string) => {
    if (!authorId) return
    const full = getUserById(authorId)
    if (full) {
      setProfileUser(full)
      setIsProfileOpen(true)
    }
  }

  const ProfileTooltip = ({
    author,
    children,
  }: {
    author: {
      id?: string
      name: string
      email?: string
      batch?: string
      program?: string
      avatar?: string
      role?: string
    }
    children: React.ReactNode
  }) => {
    const full = author.id ? getUserById(author.id) : undefined
    const role = full?.role ?? author?.["role"] ?? "member"
    const batch = full?.batch ?? author?.["batch"] ?? "—"
    const program = full?.program ?? author?.["program"] ?? "—"
    const avatar = full?.avatar ?? author.avatar ?? "/diverse-avatars.png"
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="inline-flex items-center gap-2 cursor-pointer">{children}</span>
        </TooltipTrigger>
        <TooltipContent className="p-3 max-w-[280px]">
          <div className="flex items-center gap-3">
            <img
              src={avatar || "/placeholder.svg"}
              alt={`${author.name} avatar`}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="min-w-0">
              <p className="font-medium text-sm truncate">{author.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-[10px] capitalize">
                  {role}
                </Badge>
                <span className="text-xs text-gray-500 truncate">{batch}</span>
              </div>
              <p className="text-xs text-gray-600 truncate mt-0.5">{program}</p>
            </div>
          </div>
          {full?.skills?.length ? (
            <div className="mt-2 flex flex-wrap gap-1">
              {full.skills.slice(0, 3).map((s) => (
                <Badge key={s} variant="outline" className="text-[10px]">
                  {s}
                </Badge>
              ))}
            </div>
          ) : null}
        </TooltipContent>
      </Tooltip>
    )
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Please log in to access the Q&A forum.</p>
      </div>
    )
  }

  return (
    <TooltipProvider delayDuration={150}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold">Technical Q&A Forum</h2>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-yellow-500" />
                <span>Ask question: +10 stars</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-yellow-500" />
                <span>Answer question: +5 stars</span>
              </div>
            </div>
          </div>
          <Button onClick={() => setShowQuestionModal(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Ask Question
          </Button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search questions, users, tags, or content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          {searchQuery && (
            <div className="mt-2 text-sm text-gray-600">
              {filteredQuestions.length === 0 ? (
                <span>No results found for "{searchQuery}"</span>
              ) : (
                <span>
                  {filteredQuestions.length} result{filteredQuestions.length !== 1 ? "s" : ""} found for "{searchQuery}"
                </span>
              )}
            </div>
          )}
        </div>

        <div className="space-y-4">
          {filteredQuestions.length === 0 && searchQuery ? (
            <Card className="p-8 text-center">
              <div className="text-gray-500">
                <Search className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold mb-2">No questions found</h3>
                <p>Try adjusting your search terms or browse all questions.</p>
                <Button onClick={clearSearch} variant="outline" className="mt-4 bg-transparent">
                  Clear Search
                </Button>
              </div>
            </Card>
          ) : (
            filteredQuestions.map((question) => (
              <Card key={question.id} className="overflow-hidden">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    {/* Vote Section */}
                    <div className="flex flex-col items-center space-y-2 min-w-[60px]">
                      <button
                        onClick={() => handleVote(question.id, null, "up")}
                        className={`p-2 rounded-full transition-colors ${
                          question.userVote === "up" ? "bg-green-100 text-green-600" : "hover:bg-gray-100 text-gray-500"
                        }`}
                        aria-label="Upvote question"
                      >
                        <ThumbsUp className="h-5 w-5" />
                      </button>
                      <span className="font-bold text-lg">{question.votes}</span>
                      <button
                        onClick={() => handleVote(question.id, null, "down")}
                        className={`p-2 rounded-full transition-colors ${
                          question.userVote === "down" ? "bg-red-100 text-red-600" : "hover:bg-gray-100 text-gray-500"
                        }`}
                        aria-label="Downvote question"
                      >
                        <ThumbsDown className="h-5 w-5" />
                      </button>
                    </div>

                    {/* Content Section */}
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-3">
                        <h3
                          className="text-lg font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
                          onClick={() => toggleQuestion(question.id)}
                        >
                          {question.title}
                        </h3>
                      </div>

                      {expandedQuestions.has(question.id) && (
                        <div className="mb-4">
                          <p className="text-gray-700 mb-4 whitespace-pre-wrap">{question.content}</p>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2 mb-4">
                        {question.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <div className="flex items-center space-x-4">
                          <span className="flex items-center">
                            <MessageSquare className="h-4 w-4 mr-1" />
                            {question.answers.length} answers
                          </span>
                          <span className="flex items-center gap-2">
                            <UserIcon className="h-4 w-4" />
                            <ProfileTooltip author={question.author}>
                              <button
                                type="button"
                                onClick={() => openProfileByAuthorId(question.author.id)}
                                className="hover:underline"
                              >
                                {question.author.name}
                              </button>
                            </ProfileTooltip>
                          </span>
                          <span className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {formatDate(question.createdAt)}
                          </span>
                        </div>
                        <Button
                          onClick={() => {
                            setSelectedQuestion(question)
                            setShowAnswerModal(true)
                          }}
                          size="sm"
                          variant="outline"
                        >
                          Answer
                        </Button>
                      </div>

                      {/* Answers Section */}
                      {expandedQuestions.has(question.id) && question.answers.length > 0 && (
                        <div className="border-t pt-4 space-y-4">
                          <h4 className="font-semibold text-gray-800">
                            {question.answers.length} Answer{question.answers.length !== 1 ? "s" : ""}
                          </h4>
                          {question.answers.map((answer) => {
                            const extendedAnswer = answer as ExtendedAnswer
                            const answerAuthor = answer.author
                            return (
                              <div key={answer.id} className="border-l-4 border-gray-200 pl-4">
                                <div className="flex gap-4">
                                  {/* Answer Vote Section */}
                                  <div className="flex flex-col items-center space-y-1 min-w-[50px]">
                                    <button
                                      onClick={() => handleVote(question.id, answer.id, "up")}
                                      className={`p-1 rounded transition-colors ${
                                        extendedAnswer.userVote === "up"
                                          ? "bg-green-100 text-green-600"
                                          : "hover:bg-gray-100 text-gray-500"
                                      }`}
                                      aria-label="Upvote answer"
                                    >
                                      <ThumbsUp className="h-4 w-4" />
                                    </button>
                                    <span className="font-semibold">{answer.votes}</span>
                                    <button
                                      onClick={() => handleVote(question.id, answer.id, "down")}
                                      className={`p-1 rounded transition-colors ${
                                        extendedAnswer.userVote === "down"
                                          ? "bg-red-100 text-red-600"
                                          : "hover:bg-gray-100 text-gray-500"
                                      }`}
                                      aria-label="Downvote answer"
                                    >
                                      <ThumbsDown className="h-4 w-4" />
                                    </button>
                                    {answer.isAccepted && <CheckCircle className="h-5 w-5 text-green-600" />}
                                  </div>

                                  {/* Answer Content */}
                                  <div className="flex-1">
                                    <p className="text-gray-700 mb-3 whitespace-pre-wrap">{answer.content}</p>
                                    <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                                      <div className="flex items-center space-x-2">
                                        <ProfileTooltip author={answerAuthor}>
                                          <button
                                            type="button"
                                            onClick={() => openProfileByAuthorId(answerAuthor.id)}
                                            className="flex-shrink-0"
                                            aria-label={`Open ${answerAuthor.name} profile`}
                                          >
                                            <img
                                              src={answerAuthor.avatar || "/placeholder.svg?height=24&width=24&text=U"}
                                              alt={answerAuthor.name}
                                              className="w-6 h-6 rounded-full"
                                            />
                                          </button>
                                        </ProfileTooltip>
                                        <ProfileTooltip author={answerAuthor}>
                                          <button
                                            type="button"
                                            onClick={() => openProfileByAuthorId(answerAuthor.id)}
                                            className="hover:underline"
                                          >
                                            {answerAuthor.name}
                                          </button>
                                        </ProfileTooltip>
                                        <span>•</span>
                                        <span>{formatDate(answer.createdAt)}</span>
                                      </div>
                                      <Button
                                        onClick={() => setReplyingTo(replyingTo === answer.id ? null : answer.id)}
                                        size="sm"
                                        variant="ghost"
                                      >
                                        <Reply className="h-4 w-4 mr-1" />
                                        Reply
                                      </Button>
                                    </div>

                                    {/* Reply Form */}
                                    {replyingTo === answer.id && (
                                      <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                                        <textarea
                                          value={replyContent}
                                          onChange={(e) => setReplyContent(e.target.value)}
                                          placeholder="Write your reply..."
                                          className="w-full p-2 border border-gray-300 rounded resize-none"
                                          rows={3}
                                        />
                                        <div className="flex justify-end space-x-2 mt-2">
                                          <Button onClick={() => setReplyingTo(null)} size="sm" variant="outline">
                                            Cancel
                                          </Button>
                                          <Button
                                            onClick={() => handleReply(answer.id)}
                                            size="sm"
                                            className="bg-blue-600 hover:bg-blue-700"
                                          >
                                            Reply
                                          </Button>
                                        </div>
                                      </div>
                                    )}

                                    {/* Replies */}
                                    {extendedAnswer.replies && extendedAnswer.replies.length > 0 && (
                                      <div className="space-y-2 border-l-2 border-gray-100 pl-4">
                                        {extendedAnswer.replies.map((reply) => (
                                          <div key={reply.id} className="bg-gray-50 p-3 rounded">
                                            <div className="flex items-center space-x-2 text-xs text-gray-500 mb-1">
                                              <Tooltip>
                                                <TooltipTrigger asChild>
                                                  <span className="inline-flex items-center gap-2">
                                                    <img
                                                      src={
                                                        reply.author.avatar ||
                                                        "/placeholder.svg?height=16&width=16&text=U"
                                                      }
                                                      alt={reply.author.name}
                                                      className="w-4 h-4 rounded-full"
                                                    />
                                                    <span className="font-medium">{reply.author.name}</span>
                                                  </span>
                                                </TooltipTrigger>
                                                <TooltipContent className="p-2">
                                                  <p className="text-xs">Community member</p>
                                                </TooltipContent>
                                              </Tooltip>
                                              <span>•</span>
                                              <span>{formatDate(reply.createdAt)}</span>
                                            </div>
                                            <p className="text-sm text-gray-700">{reply.content}</p>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        <QuestionModal
          isOpen={showQuestionModal}
          onClose={() => setShowQuestionModal(false)}
          onSubmit={handleAskQuestion}
        />

        <AnswerModal
          isOpen={showAnswerModal}
          onClose={() => setShowAnswerModal(false)}
          onSubmit={handleAnswerQuestion}
          questionTitle={selectedQuestion?.title || ""}
        />

        {/* Full profile modal */}
        {profileUser && (
          <BatchProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} user={profileUser} />
        )}
      </div>
    </TooltipProvider>
  )
}
