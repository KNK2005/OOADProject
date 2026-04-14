package service;

import com.google.firebase.database.DataSnapshot;
import com.google.firebase.database.DatabaseError;
import com.google.firebase.database.DatabaseReference;
import com.google.firebase.database.FirebaseDatabase;
import com.google.firebase.database.ValueEventListener;

import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.CountDownLatch;

public class DashboardService {
    private final LearnerService learnerService;
    private final CourseService courseService;
    private final DatabaseReference learnerRef;

    public DashboardService() {
        this.learnerService = new LearnerService();
        this.courseService = new CourseService();
        this.learnerRef = FirebaseDatabase.getInstance().getReference("learners");
    }

    public Map<String, Object> getDashboardStats(String username) throws Exception {
        List<String> enrolledCourseIds = learnerService.getEnrollments(username);
        int enrolledCount = enrolledCourseIds.size();

        Map<String, Object> stats = new HashMap<>();
        stats.put("enrolledCount", enrolledCount);
        stats.put("completedCount", 0);
        stats.put("avgProgress", 0);
        stats.put("certificateCount", 0);

        if (enrolledCount == 0) {
            return stats;
        }

        Set<String> enrolledSet = new HashSet<>(enrolledCourseIds);
        Map<String, Integer> progressByCourse = new HashMap<>();
        Map<String, Boolean> certificateByCourse = new HashMap<>();

        CountDownLatch progressLatch = new CountDownLatch(1);
        learnerRef.child(username).child("courseProgress").addListenerForSingleValueEvent(new ValueEventListener() {
            @Override
            public void onDataChange(DataSnapshot snapshot) {
                if (snapshot.exists()) {
                    for (DataSnapshot courseSnapshot : snapshot.getChildren()) {
                        String courseId = courseSnapshot.getKey();
                        if (courseId == null || !enrolledSet.contains(courseId)) {
                            continue;
                        }

                        int overallProgress = 0;
                        if (courseSnapshot.hasChild("overallProgress")) {
                            Object progressObj = courseSnapshot.child("overallProgress").getValue();
                            if (progressObj instanceof Long) {
                                overallProgress = ((Long) progressObj).intValue();
                            } else if (progressObj instanceof Integer) {
                                overallProgress = (Integer) progressObj;
                            }
                        }

                        boolean certificateUnlocked = false;
                        if (courseSnapshot.hasChild("certificateUnlocked")) {
                            Boolean certObj = courseSnapshot.child("certificateUnlocked").getValue(Boolean.class);
                            certificateUnlocked = certObj != null && certObj;
                        }

                        progressByCourse.put(courseId, overallProgress);
                        certificateByCourse.put(courseId, certificateUnlocked);
                    }
                }
                progressLatch.countDown();
            }

            @Override
            public void onCancelled(DatabaseError error) {
                progressLatch.countDown();
            }
        });

        progressLatch.await();

        CountDownLatch legacyProgressLatch = new CountDownLatch(1);
        learnerRef.child(username).child("progress").addListenerForSingleValueEvent(new ValueEventListener() {
            @Override
            public void onDataChange(DataSnapshot snapshot) {
                if (snapshot.exists()) {
                    for (DataSnapshot progressSnapshot : snapshot.getChildren()) {
                        String courseId = progressSnapshot.getKey();
                        if (courseId == null || !enrolledSet.contains(courseId) || progressByCourse.containsKey(courseId)) {
                            continue;
                        }

                        int progress = 0;
                        Object progressObj = progressSnapshot.getValue();
                        if (progressObj instanceof Long) {
                            progress = ((Long) progressObj).intValue();
                        } else if (progressObj instanceof Integer) {
                            progress = (Integer) progressObj;
                        }
                        progressByCourse.put(courseId, progress);
                    }
                }
                legacyProgressLatch.countDown();
            }

            @Override
            public void onCancelled(DatabaseError error) {
                legacyProgressLatch.countDown();
            }
        });

        legacyProgressLatch.await();

        int completedCount = 0;
        int certificateCount = 0;
        int progressTotal = 0;

        for (String courseId : enrolledCourseIds) {
            int progress = progressByCourse.getOrDefault(courseId, 0);
            boolean certificateUnlocked = certificateByCourse.getOrDefault(courseId, false);

            progressTotal += progress;
            if (progress >= 100) {
                completedCount++;
            }
            if (certificateUnlocked) {
                certificateCount++;
            }
        }

        int avgProgress = Math.round((float) progressTotal / enrolledCount);

        stats.put("completedCount", completedCount);
        stats.put("avgProgress", avgProgress);
        stats.put("certificateCount", certificateCount);
        return stats;
    }
}
