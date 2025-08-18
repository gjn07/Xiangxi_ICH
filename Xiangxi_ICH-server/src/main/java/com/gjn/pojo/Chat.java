package com.gjn.pojo;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public class Chat {
    @NotNull
    private Integer id;
    @NotNull
    private Integer senderId;
    @NotNull
    private Integer receiverId;
    @NotNull
    private String content;
    private Integer is_read;
    @NotNull
    private LocalDateTime create_time;
}
