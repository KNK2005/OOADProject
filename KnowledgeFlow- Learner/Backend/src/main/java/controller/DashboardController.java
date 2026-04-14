package controller;

import io.javalin.http.Context;
import service.DashboardService;
import service.UserService;

import java.util.Map;

public class DashboardController {
    private final DashboardService dashboardService;
    private final UserService userService;

    public DashboardController() {
        this.dashboardService = new DashboardService();
        this.userService = new UserService();
    }

    public void getDashboardStats(Context ctx) {
        try {
            String username = ctx.pathParam("username");
            if (username == null || username.isEmpty()) {
                ctx.status(400).json(Map.of("error", "Username is required"));
                return;
            }

            if (!userService.userExists(username)) {
                ctx.status(404).json(Map.of("error", "User not found"));
                return;
            }

            Map<String, Object> stats = dashboardService.getDashboardStats(username);
            ctx.status(200).json(stats);
        } catch (Exception e) {
            e.printStackTrace();
            ctx.status(500).json(Map.of("error", "Failed to retrieve dashboard stats: " + e.getMessage()));
        }
    }
}
