package com.textclesia.documentservice.controller;

import com.textclesia.documentservice.model.Request;
import com.textclesia.documentservice.repository.RequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/requests")
public class RequestController {

    @Autowired
    private RequestRepository requestRepository;

    @PostMapping
    public ResponseEntity<Request> createRequest(@RequestBody Request request) {
        request.setStatus("PENDING");
        // TODO: Trigger PDF Generation and Notification
        return ResponseEntity.ok(requestRepository.save(request));
    }

    @GetMapping("/user/{userId}")
    public List<Request> getUserRequests(@PathVariable Long userId) {
        return requestRepository.findByUserId(userId);
    }

    @GetMapping("/diocese/{dioceseId}")
    public List<Request> getDioceseRequests(@PathVariable Long dioceseId) {
        return requestRepository.findByDioceseId(dioceseId);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Request> updateStatus(@PathVariable Long id, @RequestBody String status) {
        return requestRepository.findById(id).map(req -> {
            req.setStatus(status);
            // TODO: if APPROVED, seal the document
            return ResponseEntity.ok(requestRepository.save(req));
        }).orElse(ResponseEntity.notFound().build());
    }
}
