package com.example.vulnapp;

import androidx.appcompat.app.AppCompatActivity;
import android.content.Context;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.Toast;

public class MainActivity extends AppCompatActivity {

    private EditText usernameEditText;
    private EditText passwordEditText;
    private Button loginButton;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        usernameEditText = findViewById(R.id.username);
        passwordEditText = findViewById(R.id.password);
        loginButton = findViewById(R.id.login_button);

        loginButton.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                String user = usernameEditText.getText().toString();
                String pass = passwordEditText.getText().toString();

                // Vulnerability: Weak Authentication / Hardcoded logic
                if (user.equals(Constants.ADMIN_USERNAME) && pass.equals(Constants.ADMIN_PASSWORD)) {
                    Toast.makeText(MainActivity.this, "Login Successful", Toast.LENGTH_SHORT).show();
                    
                    // Vulnerability: Insecure Data Storage (M2)
                    // Storing session token in plain text SharedPreferences
                    SharedPreferences sharedPref = getSharedPreferences("user_secrets", Context.MODE_PRIVATE);
                    SharedPreferences.Editor editor = sharedPref.edit();
                    editor.putString("session_token", "eyJhbGciOiJIUzI1...insecure_token_here");
                    editor.putString("username", user);
                    editor.apply();

                    // Vulnerability: Insecure Logging
                    Log.d("VULN_APP_LOGIN", "User " + user + " logged in with password: " + pass);

                } else {
                    Toast.makeText(MainActivity.this, "Invalid Credentials", Toast.LENGTH_SHORT).show();
                }
            }
        });
    }
}
