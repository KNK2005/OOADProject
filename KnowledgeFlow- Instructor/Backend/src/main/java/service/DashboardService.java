package service;

import com.google.firebase.database.DataSnapshot;
import com.google.firebase.database.DatabaseError;
import com.google.firebase.database.DatabaseReference;
import com.google.firebase.database.FirebaseDatabase;
import com.google.firebase.database.Query;
import com.google.firebase.database.ValueEventListener;

import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.CountDownLatch;

public class DashboardService {
    private final DatabaseReference courseRef;

    public DashboardService() {
        this.courseRef = FirebaseDatabase.getInstance().getReference("courses");
    }

    public Map<String, Object> getInstructorDashboardStats(String username) throws Exception {
        final int[] totalCourses = {0};
        final int[] totalStudents = {0};
        final CountDownLatch latch = new CountDownLatch(1);

        Query query = courseRef.orderByChild("creatorUsername").equalTo(username);
        query.addListenerForSingleValueEvent(new ValueEventListener() {
            @Override
            public void onDataChange(DataSnapshot snapshot) {
                if (snapshot.exists()) {
                    for (DataSnapshot courseSnapshot : snapshot.getChildren()) {
                        totalCourses[0]++;

                        int students = 0;
                        if (courseSnapshot.hasChild("students")) {
                            Object studentsObj = courseSnapshot.child("students").getValue();
                            if (studentsObj instanceof Long) {
                                students = ((Long) studentsObj).intValue();
                            } else if (studentsObj instanceof Integer) {
                                students = (Integer) studentsObj;
                            }
                        }
                        totalStudents[0] += students;
                    }
                }
                latch.countDown();
            }

            @Override
            public void onCancelled(DatabaseError error) {
                latch.countDown();
            }
        });

        latch.await();

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalCourses", totalCourses[0]);
        stats.put("totalStudents", totalStudents[0]);
        return stats;
    }
}
