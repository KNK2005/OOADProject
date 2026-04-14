import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from './components/Layout';
import useAuth from './hooks/useAuth';
import useCourses from './hooks/useCourses';

export default function MyLearningPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const {
    enrolledCourses,
    isLoading,
    error,
    fetchEnrolledCourses
  } = useCourses(user?.username);

  useEffect(() => {
    if (user?.username) {
      fetchEnrolledCourses();
    }
  }, [user, fetchEnrolledCourses]);

  return (
    <Layout>
      <div className="px-8 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-extrabold text-on-surface">My Learning</h2>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2 bg-surface-container-low text-on-surface-variant rounded-xl font-semibold text-sm hover:bg-primary hover:text-white transition-all"
          >
            Back to Dashboard
          </button>
        </div>

        {isLoading ? (
          <div className="bg-white rounded-3xl p-10 shadow-sm text-center text-on-surface-variant">
            Loading enrolled courses...
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-3xl p-6 text-red-700 text-sm font-medium">
            {error}
          </div>
        ) : enrolledCourses.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 shadow-sm text-center border border-surface-container">
            <h3 className="text-lg font-bold text-on-surface mb-2">No enrolled courses yet</h3>
            <p className="text-sm text-on-surface-variant mb-5">Browse courses from your dashboard and enroll to start learning.</p>
            <button
              onClick={() => navigate('/dashboard')}
              className="px-6 py-3 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary-dim transition-all"
            >
              Explore Courses
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.map((course) => {
              const progress = Number(course.progress || 0);
              return (
                <div key={course.id} className="bg-white rounded-3xl p-5 shadow-sm border border-surface-container flex flex-col">
                  <img
                    src={course.thumbnailUrl || 'https://via.placeholder.com/640x360?text=Course+Image'}
                    alt={course.title}
                    className="w-full h-36 object-cover rounded-2xl mb-4"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://via.placeholder.com/640x360?text=Course+Image';
                    }}
                  />
                  <h3 className="text-lg font-bold text-on-surface mb-2 line-clamp-2">{course.title}</h3>
                  <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-3">{course.category || 'Category'}</p>

                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-on-surface-variant">Progress</span>
                      <span className="text-xs font-bold text-on-surface">{progress}%</span>
                    </div>
                    <div className="h-2 bg-surface-container-low rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${progress}%` }} />
                    </div>
                  </div>

                  <button
                    onClick={() => navigate(`/course/${course.id}`)}
                    className="mt-auto py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dim transition-colors"
                  >
                    Continue Learning
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}
