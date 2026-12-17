package org.example.backend.offer.mapper;

import lombok.RequiredArgsConstructor;
import org.example.backend.coupon.domain.Coupon;
import org.example.backend.offer.domain.Offer;
import org.example.backend.offer.domain.OfferRuleVersion;
import org.example.backend.offer.dto.BenefitDto;
import org.example.backend.offer.dto.ConditionDto;
import org.example.backend.offer.dto.OfferResponse;
import org.example.backend.offer.dto.OfferSummary;
import org.springframework.stereotype.Component;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import tools.jackson.databind.node.ObjectNode;

import java.time.Instant;
import java.time.OffsetDateTime;
import java.util.List;

@Component
@RequiredArgsConstructor
public class OfferMapper {

    private final ObjectMapper objectMapper;

    public String toRuleJson(List<ConditionDto> conditions) {
        ObjectNode root = objectMapper.createObjectNode();
        root.set("conditions", objectMapper.valueToTree(conditions == null ? List.of() : conditions));
        return objectMapper.writeValueAsString(root);
    }

    public String toBenefitJson(BenefitDto benefit) {
        return objectMapper.writeValueAsString(benefit);
    }

    public List<ConditionDto> readConditions(String ruleJson) {
        JsonNode node = objectMapper.readTree(ruleJson).get("conditions");
        if (node == null || node.isNull()) return List.of();
        return objectMapper.convertValue(node, new TypeReference<List<ConditionDto>>() { });
    }

    public BenefitDto readBenefit(String benefitJson) {
        return objectMapper.readValue(benefitJson, BenefitDto.class);
    }

    public Instant toInstant(OffsetDateTime time) {
        return time == null ? null : time.toInstant();
    }

    public OfferResponse toResponse(Offer o, List<Coupon> coupons) {
        OfferRuleVersion v = o.getCurrentVersion();
        BenefitDto benefit = v == null ? null : readBenefit(v.getBenefitJson());
        List<ConditionDto> conditions = v == null ? List.of() : readConditions(v.getRuleJson());

        Coupon first = coupons.isEmpty() ? null : coupons.get(0);
        int used = coupons.stream().mapToInt(Coupon::getUsedCount).sum();
        OfferResponse.CouponInfo info = new OfferResponse.CouponInfo(
                o.isCouponRequired(),
                coupons.size(),
                first == null ? null : first.getTotalLimit(),
                first == null ? null : first.getPerUserLimit(),
                used);

        return new OfferResponse(
                o.getId(), o.getName(), o.getDescription(), o.getStatus(), o.getPriority(),
                o.getStackingMode(), o.getGroup() == null ? null : o.getGroup().getId(),
                o.getBenefitType(), v == null ? null : v.getVersionNo(),
                o.getValidFrom(), o.getValidTo(), benefit, conditions, info, o.getRowVersion());
    }

    public OfferSummary toSummary(Offer o, List<Coupon> coupons) {
        String label;
        if (!o.isCouponRequired()) label = "Auto";
        else if (coupons.size() == 1) label = coupons.get(0).getCode();
        else label = coupons.size() + " codes";

        Integer limit = coupons.isEmpty() ? null : coupons.get(0).getTotalLimit();
        int used = coupons.stream().mapToInt(Coupon::getUsedCount).sum();

        return new OfferSummary(o.getId(), o.getName(), o.getBenefitType(), o.getStatus(),
                o.getPriority(), label, used, limit, o.getValidTo());
    }
}