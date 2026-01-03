package ma.enset.ebankbackend;

import ma.enset.ebankbackend.entities.User;
import ma.enset.ebankbackend.enums.RoleName;
import ma.enset.ebankbackend.repositories.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class  EbankBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(EbankBackendApplication.class, args);
    }

    @Bean
    CommandLineRunner initUsers(UserRepository userRepository,
                                PasswordEncoder passwordEncoder) {
        return args -> {

            if (!userRepository.existsByUsername("ali@test.com")) {
                User user = new User();
                user.setUsername("ali@test.com");
                user.setPassword(passwordEncoder.encode("1234"));
                user.setRole(RoleName.CLIENT);

                userRepository.save(user);
                System.out.println("✅ Utilisateur ali@test.com créé");
            } else {
                System.out.println("ℹ️ Utilisateur ali@test.com existe déjà");
            }
        };
    }
}
