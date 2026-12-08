package com.itsm;
import jakarta.servlet.http.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.*;
import org.springframework.security.core.context.*;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController @RequestMapping("/api/auth")
public class AuthController {
  record Login(String email, String password) {}
  private final AuthenticationManager am;
  private final AdminRepository admins;
  private final PasswordEncoder encoder;
  AuthController(AuthenticationManager am, AdminRepository admins, PasswordEncoder encoder){
    this.am=am;
    this.admins=admins;
    this.encoder=encoder;
  }

  @PostMapping("/register")
  public ResponseEntity<?> register(@RequestBody Login r){
    String email = r.email() == null ? "" : r.email().trim().toLowerCase();
    if (!email.matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")) {
      return ResponseEntity.badRequest().body(Map.of("error", "Enter a valid email address"));
    }
    if (r.password() == null || r.password().length() < 8) {
      return ResponseEntity.badRequest().body(Map.of("error", "Password must be at least 8 characters"));
    }
    if (admins.findByEmail(email).isPresent()) {
      return ResponseEntity.status(409).body(Map.of("error", "An account with this email already exists"));
    }

    Admin admin = new Admin();
    admin.setEmail(email);
    admin.setPasswordHash(encoder.encode(r.password()));
    admins.save(admin);
    return ResponseEntity.status(201).body(Map.of("email", email));
  }
  @PostMapping("/login")
  public ResponseEntity<?> login(@RequestBody Login r, HttpServletRequest req, HttpServletResponse res){
    try {
      String email = r.email() == null ? "" : r.email().trim().toLowerCase();
      Authentication a = am.authenticate(new UsernamePasswordAuthenticationToken(email, r.password()));
      SecurityContext ctx = SecurityContextHolder.createEmptyContext(); ctx.setAuthentication(a);
      SecurityContextHolder.setContext(ctx);
      new HttpSessionSecurityContextRepository().saveContext(ctx, req, res);
      return ResponseEntity.ok(Map.of("email", a.getName()));
    } catch (AuthenticationException e){ return ResponseEntity.status(401).body(Map.of("error","Invalid email or password")); }
  }
  @GetMapping("/me") public Map<String,String> me(Authentication a){ return Map.of("email", a.getName()); }
  @PostMapping("/logout") public Map<String,String> logout(HttpServletRequest r){ var s=r.getSession(false); if(s!=null) s.invalidate(); SecurityContextHolder.clearContext(); return Map.of("ok","true"); }
}
