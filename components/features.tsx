import { Users, MessageSquare, BookOpen } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">Key Features</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our platform connects INSA students and alumni through specialized features designed for technical growth
            and collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card className="border-t-4 border-t-blue-500 hover:scale-105 transition-all duration-300 cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="bg-blue-100 p-3 rounded-full mb-4">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Batch-Based Grouping</h3>
                <p className="text-gray-600">
                  Connect with your training cohort in dedicated spaces for collaboration and support.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-t-4 border-t-orange-500 hover:scale-105 transition-all duration-300 cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="bg-orange-100 p-3 rounded-full mb-4">
                  <MessageSquare className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Technical Q&A Forum</h3>
                <p className="text-gray-600">
                  Post questions, share answers, and build knowledge within the INSA tech community.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-t-4 border-t-green-500 hover:scale-105 transition-all duration-300 cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="bg-green-100 p-3 rounded-full mb-4">
                  <BookOpen className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Public Tech Portfolios</h3>
                <p className="text-gray-600">
                  Showcase your projects and skills to build your professional tech profile.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
