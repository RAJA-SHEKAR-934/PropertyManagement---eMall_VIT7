package com.emall.modules.user.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "roles")
public class Role {

    public enum Code {
        ADMIN,
        MARKETING_STAFF,
        SPACE_OWNER
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, unique = true, length = 40)
    private Code code;

    @Column(name = "display_name", length = 120)
    private String displayName;

    public Long getId() {
        return id;
    }

    public Code getCode() {
        return code;
    }

    public void setCode(Code code) {
        this.code = code;
    }

    public String getDisplayName() {
        return displayName;
    }

    public void setDisplayName(String displayName) {
        this.displayName = displayName;
    }

    // Temporary methods to avoid compilation errors
    public java.time.LocalDateTime getCreatedAt() {
        return null; // Return null for now
    }

    public java.time.LocalDateTime getUpdatedAt() {
        return null; // Return null for now
    }
}
