package service;

import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.auth.oauth2.ServiceAccountCredentials;

import java.io.FileInputStream;
import java.io.IOException;

public class FirebaseService {
    private static FirebaseService instance;
    
    private FirebaseService() {}
    
    public static FirebaseService getInstance() {
        if (instance == null) {
            instance = new FirebaseService();
        }
        return instance;
    }
    
    public void initializeFirebase() throws IOException {
        String firebasePath = System.getenv("FIREBASE_CONFIG_PATH");
        if (firebasePath == null || firebasePath.isBlank()) {
            firebasePath = "firebase.json";
        }

        ServiceAccountCredentials credentials;
        try (FileInputStream serviceAccount = new FileInputStream(firebasePath)) {
            credentials = ServiceAccountCredentials.fromStream(serviceAccount);
        }

        String databaseUrl = System.getenv("FIREBASE_DATABASE_URL");
        if (databaseUrl == null || databaseUrl.isBlank()) {
            // Preferred regional RTDB endpoint format; if your project uses a different
            // region/instance, override with FIREBASE_DATABASE_URL.
            databaseUrl = "https://" + credentials.getProjectId() + "-default-rtdb.asia-southeast1.firebasedatabase.app";
        }

        FirebaseOptions options = FirebaseOptions.builder()
            .setCredentials(credentials)
            .setDatabaseUrl(databaseUrl)
            .build();
            
        if (FirebaseApp.getApps().isEmpty()) {
            FirebaseApp.initializeApp(options);
        }
    }
}