import React, { useEffect, useState } from 'react';
import Layout from './components/Layout';
import useAuth from './hooks/useAuth';
import useCourses from './hooks/useCourses';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const { user } = useAuth();
  const {
    enrolledCourses,
    allCourses,
    isLoading,
    fetchEnrolledCourses,
    fetchAllCourses,
    enrollInCourse
  } = useCourses(user?.username);
  
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchEnrolledCourses();
      fetchAllCourses();
    }
  }, [user, fetchEnrolledCourses, fetchAllCourses]);

  const handleEnroll = async (courseId) => {
    try {
      await enrollInCourse(courseId);
    } catch (err) {
      alert("Enrollment failed: " + err.message);
    }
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
                  <span className="material-symbols-outlined text-[14px] mr-1" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                  7-day streak
                </span>
                <h2 className="text-4xl font-extrabold tracking-tight">Welcome back, {user?.username}</h2>
                <p className="text-white/80 max-w-md font-medium text-lg leading-relaxed">
                  You're doing great! You've completed 85% of your weekly goal.
                </p>
              </div>
              <div>
                <button
                  onClick={() => {
                    if (enrolledCourses.length > 0) navigate('/course/' + enrolledCourses[0].id);
                  }}
                  className="bg-white text-primary px-8 py-3 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center gap-2 w-fit"
                >
                  Continue: {enrolledCourses.length > 0 ? enrolledCourses[0].title : 'Get started'}
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute right-[-10%] bottom-[-20%] w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute top-[-20%] right-[10%] w-40 h-40 bg-secondary-fixed/20 rounded-full blur-2xl"></div>
          </div>
          
          {/* Stat Cards Grid (Partially static, bounded to wireframe logic constraints) */}
          <div className="col-span-12 lg:col-span-4 grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="w-10 h-10 bg-primary-container/30 text-primary rounded-xl flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">auto_stories</span>
              </div>
              <div>
                <p className="text-xs font-bold text-outline-variant uppercase tracking-widest">Active Courses</p>
                <h3 className="text-3xl font-extrabold text-on-surface">{enrolledCourses.length}</h3>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="w-10 h-10 bg-secondary-container text-secondary rounded-xl flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">trending_up</span>
              </div>
              <div>
                <p className="text-xs font-bold text-outline-variant uppercase tracking-widest">Avg. Progress</p>
                <h3 className="text-3xl font-extrabold text-on-surface">68%</h3>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="w-10 h-10 bg-error-container/20 text-error rounded-xl flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">assignment_late</span>
              </div>
              <div>
                <p className="text-xs font-bold text-outline-variant uppercase tracking-widest">Due Soon</p>
                <h3 className="text-3xl font-extrabold text-on-surface">2</h3>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="w-10 h-10 bg-tertiary-container/30 text-tertiary rounded-xl flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">workspace_premium</span>
              </div>
              <div>
                <p className="text-xs font-bold text-outline-variant uppercase tracking-widest">Certificates</p>
                <h3 className="text-3xl font-extrabold text-on-surface">3</h3>
              </div>
            </div>
          </div>
        </section>

        {/* Middle Section: Learning Carousel & Deadlines */}
        <section className="grid grid-cols-12 gap-8">
          <div className="col-span-12 xl:col-span-8 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-on-surface">Continue Learning</h3>
              <button onClick={() => navigate('/learning')} className="text-primary text-sm font-semibold hover:underline">View All</button>
            </div>
            
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
              {enrolledCourses.length > 0 ? enrolledCourses.slice(0, 3).map((course, i) => (
                <div key={course.id} className="min-w-[320px] bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-primary/10 group">
                  <div className="relative h-44 overflow-hidden">
                    <img alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={course.image || `https://source.unsplash.com/random/400x300?learning,study&${i}`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center justify-between text-white mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider">Module 1 of 10</span>
                        <span className="text-xs font-bold">28%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full bg-secondary-fixed w-[28%] rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="font-bold text-lg mb-4 text-on-surface truncate">{course.title}</h4>
                    <button onClick={() => navigate('/course/' + course.id)} className="w-full py-3 bg-surface-container-low text-on-surface-variant rounded-xl font-bold text-sm hover:bg-primary-container hover:text-on-primary-container transition-all">Resume</button>
                  </div>
                </div>
              )) : (
                <p className="text-sm text-outline">You have no active courses. Start exploring!</p>
              )}
            </div>
          </div>
          
          <div className="col-span-12 xl:col-span-4 space-y-4">
            <h3 className="text-xl font-extrabold text-on-surface">Deadlines</h3>
            <div className="bg-white rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-start gap-4 p-3 rounded-2xl hover:bg-surface-container-low transition-colors group cursor-pointer">
                <div className="w-12 h-12 bg-error-container/20 text-error rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold leading-none">OCT</span>
                  <span className="text-lg font-extrabold">24</span>
                </div>
                <div className="flex-1">
                  <h5 className="font-bold text-sm text-on-surface">Research Portfolio</h5>
                  <p className="text-xs text-on-surface-variant">UX Design Fundamentals</p>
                  <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-error text-white text-[10px] font-extrabold uppercase">High Priority</span>
                </div>
              </div>
              <div className="flex items-start gap-4 p-3 rounded-2xl hover:bg-surface-container-low transition-colors group cursor-pointer">
                <div className="w-12 h-12 bg-primary-container/20 text-primary rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold leading-none">OCT</span>
                  <span className="text-lg font-extrabold">27</span>
                </div>
                <div className="flex-1">
                  <h5 className="font-bold text-sm text-on-surface">Data Visualization Lab</h5>
                  <p className="text-xs text-on-surface-variant">Python for Data Science</p>
                  <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-secondary text-white text-[10px] font-extrabold uppercase">Normal</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recommended For You */}
        <section className="grid grid-cols-12 gap-8">
          <div className="col-span-12 space-y-4">
            <h3 className="text-xl font-extrabold text-on-surface">Recommended For You</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {allCourses.filter(c => !enrolledCourses.find(ec => ec.id === c.id)).slice(0, 4).map((course, i) => (
                <div key={course.id} className="bg-white rounded-[2rem] p-4 shadow-sm hover:shadow-lg transition-all flex flex-col h-full border-t-4 border-primary">
                    <img className="w-full h-32 object-cover rounded-2xl mb-4" src={course.image || `https://source.unsplash.com/random/400x300?learning,course&${i}`} alt={course.title} />
                  <h4 className="font-bold text-md mb-2 leading-tight truncate">{course.title}</h4>
                  <p className="text-xs text-on-surface-variant flex-1 line-clamp-2">{course.description || "Course description unavailable."}</p>
                  <div className="mt-4 pt-4 border-t border-surface-container flex items-center justify-between">
                    <span className="text-xs font-bold text-primary">{course.category || 'Category'}</span>
                    <button onClick={() => handleEnroll(course.id)} className="p-2 bg-surface-container-low rounded-lg text-primary hover:bg-primary hover:text-white transition-all">
                      <span className="material-symbols-outlined text-sm">add</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
