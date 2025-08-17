"use client"

import type React from "react"

import { useState } from "react"
import { FileText, Video } from "lucide-react"

export function CareersForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: "",
    branch: "",
    degree: "",
    marks12: "",
    cgpa: "",
  })

  const [files, setFiles] = useState({
    video: null as File | null,
    marksheet: null as File | null,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "video" | "marksheet") => {
    const file = e.target.files?.[0]
    if (file) {
      setFiles({
        ...files,
        [type]: file,
      })
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", { formData, files })
    // Handle form submission here
    alert("Application submitted successfully!")
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-sky-100 rounded-lg p-8 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-sky-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-sky-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
          />
        </div>

        {/* College */}
        <div>
          <label htmlFor="college" className="block text-sm font-medium text-slate-700 mb-2">
            College/University *
          </label>
          <input
            type="text"
            id="college"
            name="college"
            required
            value={formData.college}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-sky-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
          />
        </div>

        {/* Branch */}
        <div>
          <label htmlFor="branch" className="block text-sm font-medium text-slate-700 mb-2">
            Branch/Specialization *
          </label>
          <select
            id="branch"
            name="branch"
            required
            value={formData.branch}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-sky-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
          >
            <option value="">Select Branch</option>
            <option value="computer-science">Computer Science Engineering</option>
            <option value="electrical">Electrical Engineering</option>
            <option value="mechanical">Mechanical Engineering</option>
            <option value="civil">Civil Engineering</option>
            <option value="electronics">Electronics & Communication</option>
            <option value="information-technology">Information Technology</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Degree */}
        <div>
          <label htmlFor="degree" className="block text-sm font-medium text-slate-700 mb-2">
            Degree *
          </label>
          <select
            id="degree"
            name="degree"
            required
            value={formData.degree}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-sky-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
          >
            <option value="">Select Degree</option>
            <option value="btech">B.Tech</option>
            <option value="be">B.E.</option>
            <option value="mtech">M.Tech</option>
            <option value="me">M.E.</option>
            <option value="phd">Ph.D</option>
          </select>
        </div>

        {/* 12th Marks */}
        <div>
          <label htmlFor="marks12" className="block text-sm font-medium text-slate-700 mb-2">
            12th Grade Marks (%) *
          </label>
          <input
            type="number"
            id="marks12"
            name="marks12"
            required
            min="0"
            max="100"
            step="0.01"
            value={formData.marks12}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-sky-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
          />
        </div>

        {/* Current CGPA */}
        <div className="md:col-span-2">
          <label htmlFor="cgpa" className="block text-sm font-medium text-slate-700 mb-2">
            Current CGPA *
          </label>
          <input
            type="number"
            id="cgpa"
            name="cgpa"
            required
            min="0"
            max="10"
            step="0.01"
            value={formData.cgpa}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-sky-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
          />
        </div>

        {/* Video Upload */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Introduction Video *</label>
          <div className="border-2 border-dashed border-sky-200 rounded-lg p-4 text-center hover:border-sky-300 transition-colors">
            <input
              type="file"
              accept="video/*"
              onChange={(e) => handleFileChange(e, "video")}
              className="hidden"
              id="video-upload"
              required
            />
            <label htmlFor="video-upload" className="cursor-pointer">
              <Video className="h-8 w-8 text-sky-500 mx-auto mb-2" />
              <p className="text-sm text-slate-600">{files.video ? files.video.name : "Click to upload video"}</p>
              <p className="text-xs text-slate-500 mt-1">Max size: 50MB</p>
            </label>
          </div>
        </div>

        {/* Marksheet Upload */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Marksheet Photo *</label>
          <div className="border-2 border-dashed border-sky-200 rounded-lg p-4 text-center hover:border-sky-300 transition-colors">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleFileChange(e, "marksheet")}
              className="hidden"
              id="marksheet-upload"
              required
            />
            <label htmlFor="marksheet-upload" className="cursor-pointer">
              <FileText className="h-8 w-8 text-sky-500 mx-auto mb-2" />
              <p className="text-sm text-slate-600">
                {files.marksheet ? files.marksheet.name : "Click to upload marksheet"}
              </p>
              <p className="text-xs text-slate-500 mt-1">JPG, PNG, PDF accepted</p>
            </label>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="mt-8">
        <button
          type="submit"
          className="w-full bg-sky-500 text-white py-3 px-6 rounded-lg hover:bg-sky-600 transition-colors font-semibold"
        >
          Submit Application
        </button>
      </div>
    </form>
  )
}
