package com.textclesia.notificationservice.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/notifications")
public class NotificationController {

    @PostMapping("/send")
    public String sendNotification(@RequestParam("email") String email, @RequestBody String message) {
        System.out.println("Sending email to: " + email);
        System.out.println("Message: " + message);
        // Stub: Email sending implementation would go here
        return "Email sent successfully";
    }
}
