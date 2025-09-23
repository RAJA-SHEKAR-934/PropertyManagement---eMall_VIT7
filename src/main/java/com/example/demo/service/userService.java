package com.example.demo.service;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepo;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.*;



import java.util.List;

@Service
public class userService {

//    @Autowired
    public UserRepo userRepo;
    public PasswordEncoder passwordEncoder;

    public userService(UserRepo userRepo, PasswordEncoder passwordEncoder) {
        this.userRepo = userRepo;
        this.passwordEncoder = passwordEncoder;
    }

    public List<User> getAll() {
        List<User> userlist =  new ArrayList<>();
        userRepo.findAll().forEach(userlist::add);
        return userlist;

    }

    public void addUser(User user) {
        user.setHashed_password(passwordEncoder.encode(user.getHashed_password()));
        userRepo.save(user);
    }

    public Object checkPassword(User user){

        try{
            List<User> userlist = getAll();

            for(User u:userlist){

                if(u.getName().equals(user.getName())){
                    return passwordEncoder.matches(user.getHashed_password(), u.getHashed_password());
                }
            }
            return false;
        }
        catch (Exception e){
            return e.getMessage();
        }
    }

    public void deleteUser(User user){
        userRepo.delete(user);

    }

}
