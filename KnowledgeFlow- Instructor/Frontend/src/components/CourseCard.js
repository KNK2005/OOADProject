import React from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, Clock, BookOpen, User, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CourseCard({ course, isEnrolled, onEnroll }) {
  const navigate = useNavigate();

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl overflow-hidden shadow-lg border border-slate-200 flex flex-col hover:border-indigo-400 transition-colors"
    >
      <div className="relative h-48">
        <img 
          src={course.thumbnailUrl || "https://via.placeholder.com/640x360?text=Course"} 
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-indigo-100 bg-opacity-90 px-2.5 py-1 rounded-md text-xs font-bold text-indigo-700 uppercase tracking-wide shadow-sm">
          {course.category}
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2">{course.title}</h3>
        <p className="text-slate-600 text-sm mb-4 flex-1 line-clamp-3">{course.description}</p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
          <div className="flex items-center text-sm font-medium text-slate-600">
            <User className="w-4 h-4 mr-2 text-indigo-500" />
            <span className="truncate w-24">{course.instructor}</span>
          </div>
          
          {isEnrolled ? (
            <button 
              onClick={() => navigate(`/course/${course.id}`)}
              className="flex items-center px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-semibold hover:bg-indigo-100 transition-all"
            >
              <PlayCircle className="w-4 h-4 mr-2" />
              Continue
            </button>
          ) : (
            <button 
              onClick={() => onEnroll && onEnroll(course.id)}
              className="flex items-center px-5 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 shadow-md hover:shadow-lg transition-all"
            >
              Enroll Now
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
