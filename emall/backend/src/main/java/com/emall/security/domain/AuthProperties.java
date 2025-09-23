package com.emall.security.domain;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Component
@ConfigurationProperties(prefix = "emall.auth")
public class AuthProperties {

    private boolean allowSelfRegister = false;

    private int jwtExpMinutes = 60;

    public boolean isAllowSelfRegister() {
        return allowSelfRegister;
    }

    public void setAllowSelfRegister(boolean allowSelfRegister) {
        this.allowSelfRegister = allowSelfRegister;
    }

    public int getJwtExpMinutes() {
        return jwtExpMinutes;
    }

    public void setJwtExpMinutes(int jwtExpMinutes) {
        this.jwtExpMinutes = jwtExpMinutes;
    }
}
