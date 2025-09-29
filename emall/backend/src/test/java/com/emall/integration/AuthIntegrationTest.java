package com.emall.integration;

import com.emall.common.api.ApiResponse;
import com.emall.security.dto.LoginRequest;
import com.emall.security.dto.LoginResponse;
import org.assertj.core.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.web.util.UriComponentsBuilder;

import java.util.Map;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("test")
class AuthIntegrationTest {

    @LocalServerPort
    private int port;

    @Autowired
    private TestRestTemplate restTemplate;

    @Test
    void loginReturnsToken() {
        ResponseEntity<ApiResponse<LoginResponse>> response = postForLogin(new LoginRequest("admin@emall.local", "Admin@123"));
        Assertions.assertThat(response.getStatusCode().is2xxSuccessful()).isTrue();
        Assertions.assertThat(response.getBody()).isNotNull();
        Assertions.assertThat(response.getBody().data()).isNotNull();
        Assertions.assertThat(response.getBody().data().accessToken()).isNotBlank();
    }

    @Test
    void meReturnsProfileWhenAuthenticated() {
        LoginResponse login = postForLogin(new LoginRequest("admin@emall.local", "Admin@123")).getBody().data();
        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(login.accessToken());
        ResponseEntity<ApiResponse<Map>> meResponse = restTemplate.exchange(
            UriComponentsBuilder.fromHttpUrl(baseUrl()).path("/api/auth/me").toUriString(),
            HttpMethod.GET,
            new HttpEntity<>(headers),
            new org.springframework.core.ParameterizedTypeReference<>() {}
        );
        Assertions.assertThat(meResponse.getStatusCode().is2xxSuccessful()).isTrue();
        Assertions.assertThat(meResponse.getBody()).isNotNull();
        Assertions.assertThat(meResponse.getBody().data()).isInstanceOf(Map.class);
        Assertions.assertThat(meResponse.getBody().data().get("email")).isEqualTo("admin@emall.local");
    }

    private ResponseEntity<ApiResponse<LoginResponse>> postForLogin(LoginRequest request) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<LoginRequest> entity = new HttpEntity<>(request, headers);
        return restTemplate.exchange(
            UriComponentsBuilder.fromHttpUrl(baseUrl()).path("/api/auth/login").toUriString(),
            HttpMethod.POST,
            entity,
            new org.springframework.core.ParameterizedTypeReference<>() {}
        );
    }

    private String baseUrl() {
        return "http://localhost:" + port;
    }
}


