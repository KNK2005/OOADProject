import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Layout from './components/Layout';
import useAuth from './hooks/useAuth';
import useCourses from './hooks/useCourses';

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    enrolledCourses,
    allCourses,
    isLoading,
    error,
    fetchEnrolledCourses,
    fetchAllCourses,
    enrollInCourse
  } = useCourses(user?.username);

  const [statsLoading, setStatsLoading] = useState(false);
  const [statsError, setStatsError] = useState(null);
  const [dashboardStats, setDashboardStats] = useState({
    enrolledCount: 0,
    completedCount: 0,
    avgProgress: 0,
    certificateCount: 0
  });

  const searchQuery = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return (params.get('search') || '').trim();
  }, [location.search]);

  useEffect(() => {
    if (!user?.username) return;
    fetchEnrolledCourses();
  }, [user, fetchEnrolledCourses]);

  useEffect(() => {
    if (!user?.username) return;
    fetchAllCourses(searchQuery);
  }, [user, searchQuery, fetchAllCourses]);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      if (!user?.username) return;
      setStatsLoading(true);
      setStatsError(null);
      try {
        const response = await fetch(`http://localhost:7001/api/users/${encodeURIComponent(user.username)}/dashboard`);
        if (!response.ok) {
          throw new Error(`Failed to fetch dashboard stats (${response.status})`);
        }
        const data = await response.json();
        setDashboardStats({
          enrolledCount: Number(data.enrolledCount || 0),
          completedCount: Number(data.completedCount || 0),
          avgProgress: Number(data.avgProgress || 0),
          certificateCount: Number(data.certificateCount || 0)
        });
      } catch (err) {
        console.error(err);
        setStatsError('Failed to load dashboard stats.');
      } finally {
        setStatsLoading(false);
      }
    };

    fetchDashboardStats();
  }, [user]);

  const enrolledCourseIds = useMemo(() => new Set(enrolledCourses.map((course) => course.id)), [enrolledCourses]);
  const availableCourses = useMemo(
    () => allCourses.filter((course) => !enrolledCourseIds.has(course.id)).slice(0, 4),
    [allCourses, enrolledCourseIds]
  );

  const handleEnroll = async (courseId) => {
    try {
      await enrollInCourse(courseId);
      await fetchAllCourses(searchQuery);
    } catch (err) {
      alert('Enrollment failed: ' + err.message);
    }
  };

  return (
    <Layout>
      <div className="px-8 py-8 space-y-8">
        <section className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8 bg-gradient-to-br from-primary to-primary-dim rounded-[2rem] p-10 relative overflow-hidden text-white shadow-xl shadow-primary/10">
            <div className="relative z-10 flex flex-col h-full justify-center space-y-6">
              <div className="space-y-2">
                <h2 className="text-4xl font-extrabold tracking-tight">Welcome back, {user?.username}</h2>
                <p className="text-white/80 max-w-md font-medium text-lg leading-relaxed">
                  Keep up your momentum by continuing your enrolled courses.
                </p>
              </div>
              <div>
                <button
                  onClick={() => {
                    if (enrolledCourses.length > 0) {
                      navigate('/course/' + enrolledCourses[0].id);
                    } else {
                      navigate('/learning');
                    }
                  }}
                  className="bg-white text-primary px-8 py-3 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center gap-2 w-fit"
                >
                  {enrolledCourses.length > 0 ? 'Continue Learning' : 'Go to My Learning'}
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
            <div className="absolute right-[-10%] bottom-[-20%] w-80 h-80 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute top-[-20%] right-[10%] w-40 h-40 bg-secondary-fixed/20 rounded-full blur-2xl" />
          </div>

          <div className="col-span-12 lg:col-span-4 grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-3xl shadow-sm flex flex-col justify-between">
              <div className="w-10 h-10 bg-primary-container/30 text-primary rounded-xl flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">auto_stories</span>
              </div>
              <div>
                <p className="text-xs font-bold text-outline-variant uppercase tracking-widest">Enrolled Courses</p>
                <h3 className="text-3xl font-extrabold text-on-surface">{statsLoading ? '-' : dashboardStats.enrolledCount}</h3>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm flex flex-col justify-between">
              <div className="w-10 h-10 bg-secondary-container text-secondary rounded-xl flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">trending_up</span>
              </div>
              <div>
                <p className="text-xs font-bold text-outline-variant uppercase tracking-widest">Avg. Progress</p>
                <h3 className="text-3xl font-extrabold text-on-surface">{statsLoading ? '-' : `${dashboardStats.avgProgress}%`}</h3>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm flex flex-col justify-between">
              <div className="w-10 h-10 bg-primary-container/20 text-primary rounded-xl flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">task_alt</span>
              </div>
              <div>
                <p className="text-xs font-bold text-outline-variant uppercase tracking-widest">Completed</p>
                <h3 className="text-3xl font-extrabold text-on-surface">{statsLoading ? '-' : dashboardStats.completedCount}</h3>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm flex flex-col justify-between">
              <div className="w-10 h-10 bg-tertiary-container/30 text-tertiary rounded-xl flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">workspace_premium</span>
              </div>
              <div>
                <p className="text-xs font-bold text-outline-variant uppercase tracking-widest">Certificates</p>
                <h3 className="text-3xl font-extrabold text-on-surface">{statsLoading ? '-' : dashboardStats.certificateCount}</h3>
              </div>
            </div>
          </div>
        </section>

        {statsError && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-red-700 font-medium">
            {statsError}
          </div>
        )}

        <section className="grid grid-cols-12 gap-8">
          <div className="col-span-12 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-on-surface">Continue Learning</h3>
              <button onClick={() => navigate('/learning')} className="text-primary text-sm font-semibold hover:underline">View All</button>
            </div>

            <div className="flex gap-6 overflow-x-auto pb-4">
              {enrolledCourses.length > 0 ? enrolledCourses.slice(0, 4).map((course, index) => {
                const progress = Number(course.progress || 0);
                return (
                  <div key={course.id} className="min-w-[320px] bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-primary/10 group">
                    <div className="relative h-44 overflow-hidden">
                      <img
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        src={course.thumbnailUrl || `https://source.unsplash.com/random/400x300?learning,study&${index}`}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/640x360?text=Course+Image';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between text-white mb-2">
                          <span className="text-xs font-bold uppercase tracking-wider">Course Progress</span>
                          <span className="text-xs font-bold">{progress}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                          <div className="h-full bg-secondary-fixed rounded-full" style={{ width: `${progress}%` }} />
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h4 className="font-bold text-lg mb-4 text-on-surface truncate">{course.title}</h4>
                      <button onClick={() => navigate('/course/' + course.id)} className="w-full py-3 bg-surface-container-low text-on-surface-variant rounded-xl font-bold text-sm hover:bg-primary hover:text-white transition-all">
                        Resume
                      </button>
                    </div>
                  </div>
                );
              }) : (
                <div className="bg-white rounded-2xl p-6 border border-surface-container text-sm text-on-surface-variant">
                  You have no active courses. Enroll from the section below.
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-12 gap-8">
          <div className="col-span-12 space-y-4">
            <h3 className="text-xl font-extrabold text-on-surface">{searchQuery ? `Search Results: "${searchQuery}"` : 'Recommended For You'}</h3>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-red-700 font-medium">
                {error}
              </div>
            )}

            {isLoading ? (
              <div className="bg-white rounded-2xl p-6 border border-surface-container text-sm text-on-surface-variant">Loading courses...</div>
            ) : availableCourses.length === 0 ? (
              <div className="bg-white rounded-2xl p-6 border border-surface-container text-sm text-on-surface-variant">
                {searchQuery ? 'No courses match your search.' : 'No recommended courses available right now.'}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6">
                {availableCourses.map((course, index) => (
                  <div key={course.id} className="bg-white rounded-[2rem] p-4 shadow-sm hover:shadow-lg transition-all flex flex-col h-full border-t-4 border-primary">
                    <img
                      className="w-full h-32 object-cover rounded-2xl mb-4"
                      src={course.thumbnailUrl || `https://source.unsplash.com/random/400x300?learning,course&${index}`}
                      alt={course.title}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://via.placeholder.com/640x360?text=Course+Image';
                      }}
                    />
                    <h4 className="font-bold text-md mb-2 leading-tight truncate">{course.title}</h4>
                    <p className="text-xs text-on-surface-variant flex-1 line-clamp-2">{course.description || 'Course description unavailable.'}</p>
                    <div className="mt-4 pt-4 border-t border-surface-container flex items-center justify-between">
                      <span className="text-xs font-bold text-primary">{course.category || 'Category'}</span>
                      <button onClick={() => handleEnroll(course.id)} className="p-2 bg-surface-container-low rounded-lg text-primary hover:bg-primary hover:text-white transition-all">
                        <span className="material-symbols-outlined text-sm">add</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </Layout>
  );
}
