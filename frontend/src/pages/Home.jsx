import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen  bg-[#F5F5FA] flex flex-col items-center justify-center p-3 mt-16">
      <div className="max-w-3xl text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
          Welcome to Our Advertisement Platform
        </h1>

        <p className="text-lg text-gray-600 leading-relaxed mb-8">
          This platform allows users to easily create and share advertisements
          with images, videos, and AI-generated descriptions. Our mission is to
          simplify post creation, boost engagement using AI tools, and offer
          seamless social media sharing.
        </p>
        <div className="bg-white shadow-lg rounded-2xl p-6 text-left mb-5">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            What You Can Do Here:
          </h2>
          <ul className="space-y-3 text-gray-700">
            <li>
              • Create ads with title, description, pricing, and media uploads
            </li>
            <li>• Generate AI-powered descriptions & hashtags</li>
            <li>• Share your ad directly to WhatsApp or Facebook</li>
            <li>• Secure login via Google or Email + Password</li>
          </ul>
        </div>
        <Link
          to={"/signUp"}
          className=" px-8 py-3 bg-[#F0F4F8] hover:bg-[#e3e4e6] font-semibold rounded-xl shadow-md transition-all"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
}
