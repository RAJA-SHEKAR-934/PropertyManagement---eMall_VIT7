package com.example.demo.controller;
import com.example.demo.model.User;
import com.example.demo.service.userService;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/user/api")

public class userController {

    public userService userService;

    public userController(userService userService)
    {
        this.userService = userService;
    }

    @PostMapping("/test")
    public String api_test(@RequestBody Map<String,Object> data){
        return data.get("message").toString();
    }

    @PostMapping("/register")
    public String register(@RequestBody User user) {
        userService.addUser(user);
        return "success";
    }

    @PostMapping("/login")
    public Object login(@RequestBody User user){

        return userService.checkPassword(user);

    }


    @GetMapping("/{name}")
    public String getUser(@PathVariable String name){
        List<User> curr_user = userService.getAll();

        if(curr_user.isEmpty()){
            return "error, as no users exist";
        }

        for(User u:curr_user){
            if(u.getName().equals(name)){
                return "user found: " + name;
            }

        }
        return "user not found";
    }
}


