package com.textclesia.documentservice.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "REQUESTS")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Request {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "USER_ID", nullable = false)
    private Long userId;

    @Column(name = "DIOCESE_ID", nullable = false)
    private Long dioceseId;

    @Column(name = "DOCUMENT_TYPE", nullable = false)
    private String documentType; // BAPTISM, CONFIRMATION, MARRIAGE

    private String status; // PENDING, APPROVED, REJECTED

    @Column(name = "REQUEST_DATE")
    private LocalDateTime requestDate;

    private String notes;

    @PrePersist
    public void prePersist() {
        requestDate = LocalDateTime.now();
        if (status == null) status = "PENDING";
    }
}
