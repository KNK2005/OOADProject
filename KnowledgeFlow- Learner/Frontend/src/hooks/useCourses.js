import { useState, useCallback } from 'react';

export default function useCourses(username) {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [allCourses, setAllCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchEnrolledCourses = useCallback(async () => {
    if (!username) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`http://localhost:7001/api/users/${username}/enrolled-courses`);
      if (!response.ok) throw new Error(`Failed to fetch enrolled courses (${response.status})`);
      const data = await response.json();
      setEnrolledCourses(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load your enrolled courses.");
      setEnrolledCourses([]);
    } finally {
      setIsLoading(false);
    }
  }, [username]);

  const fetchAllCourses = useCallback(async (searchQuery = '') => {
    setIsLoading(true);
    setError(null);
    try {
      const searchParam = searchQuery ? `?search=${encodeURIComponent(searchQuery)}` : '';
      const response = await fetch(`http://localhost:7001/api/courses${searchParam}`);
      if (!response.ok) throw new Error(`Failed to fetch courses (${response.status})`);
      const data = await response.json();
      
      const formatted = Array.isArray(data) ? data.map(course => ({
        id: course.id,
        title: course.title || "Untitled Course",
        description: course.description || "No description available",
        instructor: course.creatorUsername || "Unknown Instructor",
        category: course.category || "Uncategorized",
        thumbnailUrl: course.thumbnailUrl || "https://via.placeholder.com/640x360?text=Course+Image",
        price: course.price || "Free"
      })) : [];
      setAllCourses(formatted);
    } catch (err) {
      console.error(err);
      setError("Failed to load available courses.");
      setAllCourses([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const enrollInCourse = async (courseId) => {
    if (!username) return false;
    try {
      const response = await fetch(`http://localhost:7001/api/courses/${courseId}/enroll`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username }),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Failed to enroll (${response.status})`);
      }
      await fetchEnrolledCourses();
      return true;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  return { 
    enrolledCourses, 
    allCourses, 
    isLoading, 
    error, 
    fetchEnrolledCourses, 
    fetchAllCourses,
    enrollInCourse
  };
}