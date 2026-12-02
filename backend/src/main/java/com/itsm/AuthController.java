package com.itsm;
import jakarta.servlet.http.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.*;
import org.springframework.security.core.context.*;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController @RequestMapping("/api/auth")
public class AuthController {
  record Login(String email, String password) {}
  private final AuthenticationManager am;
  AuthController(AuthenticationManager am){ this.am=am; }
  @PostMapping("/login")
  public ResponseEntity<?> login(@RequestBody Login r, HttpServletRequest req, HttpServletResponse res){
    try {
      Authentication a = am.authenticate(new UsernamePasswordAuthenticationToken(r.email(), r.password()));
      SecurityContext ctx = SecurityContextHolder.createEmptyContext(); ctx.setAuthentication(a);
      SecurityContextHolder.setContext(ctx);
      new HttpSessionSecurityContextRepository().saveContext(ctx, req, res);
      return ResponseEntity.ok(Map.of("email", a.getName()));
    } catch (AuthenticationException e){ return ResponseEntity.status(401).body(Map.of("error","Invalid email or password")); }
  }
  @GetMapping("/me") public Map<String,String> me(Authentication a){ return Map.of("email", a.getName()); }
  @PostMapping("/logout") public Map<String,String> logout(HttpServletRequest r){ var s=r.getSession(false); if(s!=null) s.invalidate(); SecurityContextHolder.clearContext(); return Map.of("ok","true"); }
}
