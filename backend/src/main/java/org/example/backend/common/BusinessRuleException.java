package org.example.backend.common;

import java.util.Map;

public class BusinessRuleException extends RuntimeException {

    private final Map<String, String> fieldErrors;

    public BusinessRuleException(String message) {
        super(message);
        this.fieldErrors = null;
    }

    public BusinessRuleException(String message, Map<String, String> fieldErrors) {
        super(message);
        this.fieldErrors = fieldErrors;
    }

    public Map<String, String> getFieldErrors() {
        return fieldErrors;
    }
}