package com.itsm;
import jakarta.persistence.*;
@Entity @Table(name="admin")
public class Admin {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(nullable=false, unique=true) private String email;
  @Column(name="password_hash", nullable=false) private String passwordHash;
  @Column(name="created_at") private java.time.LocalDateTime createdAt = java.time.LocalDateTime.now();
  public Long getId(){return id;} public String getEmail(){return email;} public void setEmail(String e){email=e;}
  public String getPasswordHash(){return passwordHash;} public void setPasswordHash(String p){passwordHash=p;}
}
