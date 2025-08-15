export function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">How It Works</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            The INSA Talent Community Platform is exclusively for INSA members, providing a structured environment for
            technical growth and collaboration.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Step 1 */}
            <div className="flex mb-12">
              <div className="flex-shrink-0 mr-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                  1
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">INSA Membership</h3>
                <p className="text-gray-600">
                  Complete an INSA training program or camp to become eligible for platform access. Only official
                  members can participate.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex mb-12">
              <div className="flex-shrink-0 mr-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                  2
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Admin Activation</h3>
                <p className="text-gray-600">
                  Program coordinators add members to the platform through the admin system. You'll receive login
                  credentials when added.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex mb-12">
              <div className="flex-shrink-0 mr-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                  3
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Batch Assignment</h3>
                <p className="text-gray-600">
                  You'll be assigned to your training cohort's batch group, where you can connect with peers from your
                  program.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex">
              <div className="flex-shrink-0 mr-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                  4
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Full Platform Access</h3>
                <p className="text-gray-600">
                  Once logged in, you can post questions, provide answers, create your tech portfolio, and engage with
                  the INSA community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
