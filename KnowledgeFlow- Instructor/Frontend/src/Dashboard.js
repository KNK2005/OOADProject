import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import useAuth from './hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user && user.username) {
      fetchUserCourses(user.username);
    }
  }, [user]);

  const fetchUserCourses = async (username) => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:7000/courses?username=' + username);
      if (!response.ok) {
        throw new Error('Failed to fetch courses');
      }
      const coursesData = await response.json();
      const coursesArray = Object.entries(coursesData).map(([courseId, course]) => {
        return {
          id: courseId,
          ...course,
          lessons: course.lessons ? course.lessons.length : 0
        };
      });
      setCourses(coursesArray);
    } catch (error) {
      console.error("Error fetching courses:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateCourse = () => {
    navigate('/create-course');
  };

  return (
    <Layout>
      <div className="px-8 py-8 space-y-8">
        {/* Hero Strip: Bento Style */}
        <section className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8 bg-gradient-to-br from-primary to-primary-dim rounded-[2rem] p-10 relative overflow-hidden text-white shadow-xl shadow-primary/10">
            <div className="relative z-10 flex flex-col h-full justify-center space-y-6">
              <div className="space-y-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold tracking-wider uppercase">      
                  <span className="material-symbols-outlined text-[14px] mr-1" style={{ fontVariationSettings: "'FILL' 1" }}>campaign</span>       
                  Instructor Hub
                </span>
                <h2 className="text-4xl font-extrabold tracking-tight">Welcome, {user?.username}</h2>
                <p className="text-white/80 max-w-md font-medium text-lg leading-relaxed">
                  Ready to inspire? You have new student enrollments since your last visit. Let's create something amazing.
                </p>
              </div>
              <div>
                <button
                  onClick={handleCreateCourse}
                  className="bg-white text-primary px-8 py-3 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center gap-2 w-fit"
                >
                  Create New Course
                  <span className="material-symbols-outlined text-sm">add_circle</span>
                </button>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute right-[-10%] bottom-[-20%] w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute top-[-20%] right-[10%] w-40 h-40 bg-secondary-fixed/20 rounded-full blur-2xl"></div>
          </div>

          {/* Stat Cards Grid */}
          <div className="col-span-12 lg:col-span-4 grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-3xl shadow-sm flex flex-col justify-between">
              <div className="w-10 h-10 bg-primary-container/30 text-primary rounded-xl flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">video_library</span> 
              </div>
              <div>
                <p className="text-xs font-bold text-outline-variant uppercase tracking-widest">Published</p>
                <h3 className="text-3xl font-extrabold text-on-surface">{courses.length}</h3>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm flex flex-col justify-between">
              <div className="w-10 h-10 bg-secondary-container text-secondary rounded-xl flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">group</span>  
              </div>
              <div>
                <p className="text-xs font-bold text-outline-variant uppercase tracking-widest">Students</p>
                <h3 className="text-3xl font-extrabold text-on-surface">1.2k</h3>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm flex flex-col justify-between">
              <div className="w-10 h-10 bg-error-container/20 text-error rounded-xl flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">chat</span>
              </div>
              <div>
                <p className="text-xs font-bold text-outline-variant uppercase tracking-widest">Q&A Unread</p>
                <h3 className="text-3xl font-extrabold text-on-surface">14</h3>  
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm flex flex-col justify-between">
              <div className="w-10 h-10 bg-tertiary-container/30 text-tertiary rounded-xl flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">payments</span>
              </div>
              <div>
                <p className="text-xs font-bold text-outline-variant uppercase tracking-widest">Revenue</p>
                <h3 className="text-3xl font-extrabold text-on-surface">\.9k</h3>  
              </div>
            </div>
          </div>
        </section>

        {/* My Courses Section */}
        <section className="col-span-12 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-extrabold text-on-surface">Your Courses</h3>
            <button onClick={() => navigate('/create-course')} className="text-primary text-sm font-semibold hover:underline border border-primary px-3 py-1 rounded-lg">View All</button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {isLoading ? (
              <div className="col-span-full flex justify-center py-10">
                 <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
              </div>
            ) : courses.length === 0 ? (
              <div className="col-span-full bg-white shadow-sm rounded-3xl p-10 text-center border-dashed border-2 border-outline-variant/30">
                <span className="material-symbols-outlined text-5xl text-primary/30 mb-4">movie_edit</span>
                <h3 className="text-lg font-bold text-on-surface">No courses yet</h3>
                <p className="mt-1 text-sm text-on-surface-variant">Get started by creating your first course.</p>
                <button
                  onClick={handleCreateCourse}
                  className="mt-4 px-6 py-2 bg-primary-container text-on-primary-container rounded-xl text-sm font-bold active:scale-95 transition-all"
                >
                  Create Course
                </button>
              </div>
            ) : (
              courses.map((course, i) => (
                <div key={course.id} className="bg-white rounded-[2rem] p-4 shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-primary/10 group flex flex-col">
                  <div className="relative h-40 overflow-hidden rounded-2xl mb-4">
                    <img
                      src={course.thumbnailUrl}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://via.placeholder.com/640x360?text=Course+Image";
                      }}
                    />
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur text-primary text-[10px] font-extrabold px-2 py-1 rounded-lg uppercase tracking-wider shadow-sm">
                      {course.lessons} Lessons
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1 text-on-surface truncate">
                      {course.title}
                    </h3>
                    <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-4">
                      {course.category}
                    </p>
                  </div>
                  <div className="mt-auto border-t border-surface-container pt-3 flex gap-2">
                     <button onClick={() => navigate('/course/' + course.id)} className="flex-1 py-2 bg-surface-container-low text-on-surface-variant rounded-xl font-bold text-xs hover:bg-primary hover:text-white transition-all">Manage</button>
                     <button onClick={() => navigate('/edit-course/' + course.id)} className="py-2 px-3 bg-surface-container-low text-on-surface-variant rounded-xl font-bold hover:bg-secondary-container hover:text-secondary transition-all flex items-center justify-center"><span className="material-symbols-outlined text-[16px]">edit</span></button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </Layout>
  );
}

