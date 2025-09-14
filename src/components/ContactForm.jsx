import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// ✅ Validation schema
const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup.string().required("Phone is required"),
  company: yup.string().required("Company is required"),
  message: yup.string().required("Message is required"),
  suggestion: yup.string().required("Suggestion is required"),
});

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  // ✅ Handle form submit
  const onSubmit = (data) => {
    console.log("Form Submitted:", data);
    alert("Form submitted successfully!");
    reset();
  };

  return (
    <div className="min-h-screen bg-[#fdf8f4] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-4xl p-6 bg-white shadow-lg rounded-2xl md:p-10">
        
        {/* Contact Us */}
        <h2 className="mb-4 text-2xl font-bold text-gray-800">Contact Us</h2>
        <p className="mb-6 text-sm text-gray-600">
          If there is anything we can help you with, please let us know.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Name */}
            <div>
              <input
                type="text"
                placeholder="Name"
                {...register("name")}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
            </div>
            {/* Email */}
            <div>
              <input
                type="email"
                placeholder="Email"
                {...register("email")}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
              {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
            </div>
            {/* Phone */}
            <div>
              <input
                type="text"
                placeholder="Phone"
                {...register("phone")}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
              {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
            </div>
            {/* Company */}
            <div>
              <input
                type="text"
                placeholder="Company"
                {...register("company")}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
              {errors.company && <p className="text-sm text-red-500">{errors.company.message}</p>}
            </div>
          </div>

          {/* Message */}
          <div>
            <textarea
              placeholder="Please type your message here"
              {...register("message")}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none h-28 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
            {errors.message && <p className="text-sm text-red-500">{errors.message.message}</p>}
          </div>

          <button
            type="submit"
            className="px-5 py-2 text-white transition rounded-full bg-amber-800 hover:bg-amber-700"
          >
            Send Message
          </button>
        </form>

        <hr className="my-8 border-gray-300" />

        {/* Help Us Improve */}
        <h2 className="mb-4 text-2xl font-bold text-gray-800">Help Us Improve</h2>
        <p className="mb-6 text-sm text-gray-600">
          You can share your feedback and ideas below which will help us improve our website.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <textarea
              placeholder="Please type your suggestion here"
              {...register("suggestion")}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none h-28 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
            {errors.suggestion && <p className="text-sm text-red-500">{errors.suggestion.message}</p>}
          </div>

          <button
            type="submit"
            className="px-5 py-2 text-white transition rounded-full bg-amber-800 hover:bg-amber-700"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
