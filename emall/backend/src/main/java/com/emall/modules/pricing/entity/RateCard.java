package com.emall.modules.pricing.entity;

import com.emall.common.audit.AuditableEntity;
import com.emall.modules.space.entity.SpaceType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.math.BigDecimal;

@Entity
@Table(name = "rate_cards")
public class RateCard extends AuditableEntity {

    public enum RateUnit {
        HOURLY,
        DAILY,
        MONTHLY
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "space_type_id", nullable = false)
    private SpaceType spaceType;

    @ManyToOne
    @JoinColumn(name = "day_type_id")
    private DayType dayType;

    @Enumerated(EnumType.STRING)
    @Column(name = "rate_unit", nullable = false, length = 20)
    private RateUnit rateUnit = RateUnit.DAILY;

    @Column(name = "currency", nullable = false, length = 3)
    private String currency = "USD";

    @Column(name = "base_rate", nullable = false)
    private BigDecimal baseRate;

    public Long getId() {
        return id;
    }

    public SpaceType getSpaceType() {
        return spaceType;
    }

    public void setSpaceType(SpaceType spaceType) {
        this.spaceType = spaceType;
    }

    public DayType getDayType() {
        return dayType;
    }

    public void setDayType(DayType dayType) {
        this.dayType = dayType;
    }

    public RateUnit getRateUnit() {
        return rateUnit;
    }

    public void setRateUnit(RateUnit rateUnit) {
        this.rateUnit = rateUnit;
    }

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public BigDecimal getBaseRate() {
        return baseRate;
    }

    public void setBaseRate(BigDecimal baseRate) {
        this.baseRate = baseRate;
    }
}
