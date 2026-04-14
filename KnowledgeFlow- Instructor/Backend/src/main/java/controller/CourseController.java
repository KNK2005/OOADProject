package controller;

import io.javalin.http.Context;
import model.Course;
import model.Lesson;
import model.Quiz;
import service.CourseService;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

public class CourseController {
    private final CourseService courseService;
    
    public CourseController() {
        this.courseService = new CourseService();
    }
    
    public void createCourse(Context ctx) {
        try {
            // Parse JSON request body from React frontend
            Map<String, Object> requestBody = ctx.bodyAsClass(Map.class);
            
            // Extract required fields
            String title = (String) requestBody.get("title");
            String description = (String) requestBody.get("description");
            String category = (String) requestBody.get("category");
            String thumbnailUrl = (String) requestBody.get("thumbnailUrl");
            String username = (String) requestBody.get("username");
            
            // Validate required fields
            if (title == null || description == null || thumbnailUrl == null || username == null) {
                ctx.status(400).json(Map.of("error", "Missing required course information"));
                return;
            }
            
            // Optional fields
            String certificateLink = (String) requestBody.get("certificateLink");
            
            // Create course object
            String courseId = UUID.randomUUID().toString();
            Course course = new Course(courseId, title, description, category, thumbnailUrl, username);
            
            if (certificateLink != null && !certificateLink.isEmpty()) {
                course.setCertificateLink(certificateLink);
            }

            Object createdAtObj = requestBody.get("createdAt");
            if (createdAtObj instanceof Long) {
                course.setCreatedAt((Long) createdAtObj);
            } else if (createdAtObj instanceof Integer) {
                course.setCreatedAt(((Integer) createdAtObj).longValue());
            }
            
            // Handle lessons if present
            List<Map<String, Object>> rawLessons = (List<Map<String, Object>>) requestBody.get("lessons");
            if (rawLessons != null && !rawLessons.isEmpty()) {
                for (Map<String, Object> rawLesson : rawLessons) {
                    Lesson lesson = new Lesson();
                    Object lessonIdObj = rawLesson.get("id");
                    String lessonId = lessonIdObj == null ? null : String.valueOf(lessonIdObj);
                    lesson.setId((lessonId != null && !lessonId.isEmpty()) ? lessonId : UUID.randomUUID().toString());
                    lesson.setTitle((String) rawLesson.get("title"));

                    String lessonContent = (String) rawLesson.get("content");
                    if (lessonContent == null) {
                        lessonContent = (String) rawLesson.get("description");
                    }
                    lesson.setContent(lessonContent);
                    
                    if (rawLesson.get("order") != null) {
                        if (rawLesson.get("order") instanceof Integer) {
                            lesson.setOrder((Integer) rawLesson.get("order"));
                        } else if (rawLesson.get("order") instanceof Long) {
                            lesson.setOrder(((Long) rawLesson.get("order")).intValue());
                        }
                    } else {
                        lesson.setOrder(course.getLessons().size() + 1);
                    }
                    
                    if (rawLesson.get("videoUrl") != null) {
                        lesson.setVideoUrl((String) rawLesson.get("videoUrl"));
                    }
                    
                    course.addLesson(lesson);
                }
            }
            
            // Handle quizzes if present
            List<Map<String, Object>> rawQuizzes = (List<Map<String, Object>>) requestBody.get("quizzes");
            if (rawQuizzes != null && !rawQuizzes.isEmpty()) {
                for (Map<String, Object> rawQuiz : rawQuizzes) {
                    Quiz quiz = new Quiz();
                    Object quizIdObj = rawQuiz.get("id");
                    String quizId = quizIdObj == null ? null : String.valueOf(quizIdObj);
                    quiz.setId((quizId != null && !quizId.isEmpty()) ? quizId : UUID.randomUUID().toString());
                    quiz.setQuestion((String) rawQuiz.get("question"));
                    
                    // Handle options
                    List<String> options = (List<String>) rawQuiz.get("options");
                    quiz.setOptions(options);
                    
                    // Handle correctOption
                    if (rawQuiz.get("correctOption") != null) {
                        if (rawQuiz.get("correctOption") instanceof Integer) {
                            quiz.setCorrectOption((Integer) rawQuiz.get("correctOption"));
                        } else if (rawQuiz.get("correctOption") instanceof Long) {
                            quiz.setCorrectOption(((Long) rawQuiz.get("correctOption")).intValue());
                        }
                    }
                    
                    course.addQuiz(quiz);
                }
            }
            
            // Save course using service
            Course createdCourse = courseService.createCourse(course);
            
            // Return success response
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Course created successfully");
            response.put("courseId", createdCourse.getId());
            
            ctx.status(201).json(response);
            
        } catch (Exception e) {
            e.printStackTrace();
            ctx.status(500).json(Map.of("error", "Failed to create course: " + e.getMessage()));
        }
    }

    public void updateCourse(Context ctx) {
        try {
            String courseId = ctx.pathParam("id");
            if (courseId == null || courseId.isEmpty()) {
                ctx.status(400).json(Map.of("error", "Course ID is required"));
                return;
            }

            Map<String, Object> requestBody = ctx.bodyAsClass(Map.class);

            String title = (String) requestBody.get("title");
            String description = (String) requestBody.get("description");
            String category = (String) requestBody.get("category");
            String thumbnailUrl = (String) requestBody.get("thumbnailUrl");
            String username = (String) requestBody.get("username");

            if (username == null || username.isEmpty()) {
                username = (String) requestBody.get("creatorUsername");
            }

            if (title == null || description == null || thumbnailUrl == null || username == null) {
                ctx.status(400).json(Map.of("error", "Missing required course information"));
                return;
            }

            Course course = new Course(courseId, title, description, category, thumbnailUrl, username);

            String certificateLink = (String) requestBody.get("certificateLink");
            if (certificateLink != null && !certificateLink.isEmpty()) {
                course.setCertificateLink(certificateLink);
            }

            Object createdAtObj = requestBody.get("createdAt");
            if (createdAtObj instanceof Long) {
                course.setCreatedAt((Long) createdAtObj);
            } else if (createdAtObj instanceof Integer) {
                course.setCreatedAt(((Integer) createdAtObj).longValue());
            }

            List<Map<String, Object>> rawLessons = (List<Map<String, Object>>) requestBody.get("lessons");
            if (rawLessons != null && !rawLessons.isEmpty()) {
                for (Map<String, Object> rawLesson : rawLessons) {
                    Lesson lesson = new Lesson();
                    Object lessonIdObj = rawLesson.get("id");
                    String lessonId = lessonIdObj == null ? null : String.valueOf(lessonIdObj);
                    lesson.setId((lessonId != null && !lessonId.isEmpty()) ? lessonId : UUID.randomUUID().toString());
                    lesson.setTitle((String) rawLesson.get("title"));

                    String lessonContent = (String) rawLesson.get("content");
                    if (lessonContent == null) {
                        lessonContent = (String) rawLesson.get("description");
                    }
                    lesson.setContent(lessonContent);

                    if (rawLesson.get("order") != null) {
                        if (rawLesson.get("order") instanceof Integer) {
                            lesson.setOrder((Integer) rawLesson.get("order"));
                        } else if (rawLesson.get("order") instanceof Long) {
                            lesson.setOrder(((Long) rawLesson.get("order")).intValue());
                        }
                    } else {
                        lesson.setOrder(course.getLessons().size() + 1);
                    }

                    if (rawLesson.get("videoUrl") != null) {
                        lesson.setVideoUrl((String) rawLesson.get("videoUrl"));
                    }

                    course.addLesson(lesson);
                }
            }

            List<Map<String, Object>> rawQuizzes = (List<Map<String, Object>>) requestBody.get("quizzes");
            if (rawQuizzes != null && !rawQuizzes.isEmpty()) {
                for (Map<String, Object> rawQuiz : rawQuizzes) {
                    Quiz quiz = new Quiz();
                    Object quizIdObj = rawQuiz.get("id");
                    String quizId = quizIdObj == null ? null : String.valueOf(quizIdObj);
                    quiz.setId((quizId != null && !quizId.isEmpty()) ? quizId : UUID.randomUUID().toString());
                    quiz.setQuestion((String) rawQuiz.get("question"));

                    List<String> options = (List<String>) rawQuiz.get("options");
                    quiz.setOptions(options);

                    if (rawQuiz.get("correctOption") != null) {
                        if (rawQuiz.get("correctOption") instanceof Integer) {
                            quiz.setCorrectOption((Integer) rawQuiz.get("correctOption"));
                        } else if (rawQuiz.get("correctOption") instanceof Long) {
                            quiz.setCorrectOption(((Long) rawQuiz.get("correctOption")).intValue());
                        }
                    }

                    course.addQuiz(quiz);
                }
            }

            Course updatedCourse = courseService.updateCourse(course);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Course updated successfully");
            response.put("courseId", updatedCourse.getId());

            ctx.status(200).json(response);
        } catch (Exception e) {
            e.printStackTrace();
            ctx.status(500).json(Map.of("error", "Failed to update course: " + e.getMessage()));
        }
    }
    
    public void getCourseById(Context ctx) {
        try {
            // Get course ID from path parameter
            String courseId = ctx.pathParam("id");
            
            if (courseId == null || courseId.isEmpty()) {
                ctx.status(400).json(Map.of("error", "Course ID is required"));
                return;
            }
            
            Course course = courseService.getCourseById(courseId);
            
            if (course != null) {
                ctx.json(course);
            } else {
                ctx.status(404).json(Map.of("error", "Course not found"));
            }
            
        } catch (Exception e) {
            e.printStackTrace();
            ctx.status(500).json(Map.of("error", "Failed to retrieve course: " + e.getMessage()));
        }
    }
    
    public void getCourses(Context ctx) {
        try {
            // Get username from query parameters
            String username = ctx.queryParam("username");
            String search = ctx.queryParam("search");
            
            if (username == null || username.isEmpty()) {
                ctx.status(400).json(errorResponse("Username parameter is required"));
                return;
            }
            
            Map<String, Course> courses = courseService.searchCoursesByUser(username, search);
            
            // Transform to JSON-friendly structure if needed
            ctx.json(courses);
            
        } catch (Exception e) {
            e.printStackTrace();
            ctx.status(500).json(errorResponse("Failed to retrieve courses: " + e.getMessage()));
        }
    }

    private Map<String, String> errorResponse(String message) {
        Map<String, String> response = new HashMap<>();
        response.put("error", message);
        return response;
    }
}