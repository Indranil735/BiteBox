package com.bitebox.controller;

import com.bitebox.entity.User;
import com.bitebox.repository.UserRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private static final String SESSION_USER_ID = "BITEBOX_USER_ID";
    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body, HttpSession session) {
        String fullName = trimOrEmpty(body.get("fullName"));
        String email = trimOrEmpty(body.get("email")).toLowerCase();
        String password = trimOrEmpty(body.get("password"));
        String phone = trimOrEmpty(body.get("phone"));
        String address = trimOrEmpty(body.get("address"));
        String city = trimOrEmpty(body.get("city"));

        if (fullName.isEmpty() || email.isEmpty() || password.length() < 4) {
            return ResponseEntity.badRequest().body(Map.of("error", "Full name, valid email, and password (4+ chars) are required."));
        }
        if (userRepository.existsByEmailIgnoreCase(email)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", "An account with this email already exists."));
        }

        User user = new User(
                fullName,
                email,
                password,
                phone.isEmpty() ? "+91 98765 43210" : phone,
                address.isEmpty() ? "MG Road, Indiranagar" : address,
                city.isEmpty() ? "Bengaluru" : city
        );
        user = userRepository.save(user);
        session.setAttribute(SESSION_USER_ID, user.getId());
        return ResponseEntity.ok(user);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body, HttpSession session) {
        String email = trimOrEmpty(body.get("email")).toLowerCase();
        String password = trimOrEmpty(body.get("password"));

        Optional<User> opt = userRepository.findByEmailIgnoreCase(email);
        if (opt.isEmpty() || !opt.get().getPassword().equals(password)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Invalid email or password."));
        }

        User user = opt.get();
        session.setAttribute(SESSION_USER_ID, user.getId());
        return ResponseEntity.ok(user);
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {
        session.invalidate();
        return ResponseEntity.ok(Map.of("message", "Logged out"));
    }

    @GetMapping("/me")
    public ResponseEntity<?> currentUser(HttpSession session) {
        Object idObj = session.getAttribute(SESSION_USER_ID);
        if (idObj instanceof Long userId) {
            return userRepository.findById(userId)
                    .<ResponseEntity<?>>map(ResponseEntity::ok)
                    .orElseGet(() -> ResponseEntity.ok(Map.of("authenticated", false)));
        }
        return ResponseEntity.ok(Map.of("authenticated", false));
    }

    private String trimOrEmpty(String value) {
        return value == null ? "" : value.trim();
    }
}
