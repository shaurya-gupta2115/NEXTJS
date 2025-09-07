import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-2xl mb-4">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 3v18m9-9H3"
              />
            </svg>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-900 via-emerald-800 to-teal-900 dark:from-white dark:via-emerald-200 dark:to-teal-200 bg-clip-text text-transparent">
            Welcome to TreeBio
          </h1>

          <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed max-w-sm mx-auto">
            Create your personalized link-in-bio page and share your world with
            a single link
          </p>
        </div>

        {/* Sign Up Form */}
        <div className=" dark:bg-gray-800/80  rounded-3xl border-gray-200/50 dark:border-gray-700/50">
          <SignUp
            appearance={{
              elements: {
                formButtonPrimary:
                  "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-medium py-2.5 px-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl",
                card: "shadow-none bg-transparent",
                headerTitle:
                  "text-2xl font-semibold text-gray-900 dark:text-white mb-2",
                headerSubtitle: "text-gray-600 dark:text-gray-300 text-sm",
                socialButtonsBlockButton:
                  "border-2 border-gray-200 dark:border-gray-600 hover:border-emerald-300 dark:hover:border-emerald-400 rounded-xl py-2.5 transition-colors duration-200",
                formFieldInput:
                  "rounded-xl border-gray-200 dark:border-gray-600 focus:border-emerald-400 focus:ring-emerald-400",
                footerActionLink:
                  "text-emerald-600 hover:text-emerald-700 font-medium",
              },
            }}
          />
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400">
          Already have an account?{" "}
          <a
            href="/sign-in"
            className="text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 font-medium transition-colors">
            Sign in here
          </a>
        </p>
      </div>
    </div>
  );
}
