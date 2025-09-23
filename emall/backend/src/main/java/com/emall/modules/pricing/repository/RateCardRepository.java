package com.emall.modules.pricing.repository;

import com.emall.modules.pricing.entity.DayType;
import com.emall.modules.pricing.entity.RateCard;
import com.emall.modules.space.entity.SpaceType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RateCardRepository extends JpaRepository<RateCard, Long> {

    List<RateCard> findBySpaceTypeAndDayType(SpaceType spaceType, DayType dayType);
}
