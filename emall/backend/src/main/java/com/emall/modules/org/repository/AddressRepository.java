package com.emall.modules.org.repository;

import com.emall.modules.org.entity.Address;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AddressRepository extends JpaRepository<Address, Long> {
}
