package com.gjn.controller;

import com.gjn.pojo.Result;
import com.gjn.service.LikeService;
import jakarta.annotation.Resource;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

/**
 * 点赞控制器
 */
@RestController
@RequestMapping("/like")
public class LikeController {

    @Resource
    private LikeService likeService;

    /**
     * 点赞
     */
    @PostMapping("/yes")
    public Result<Map<String, Object>> like(
            @RequestParam Integer userId,
            @RequestParam Integer workId) {

        boolean success = likeService.like(userId, workId);
        int count = likeService.getLikeCount(workId);

        Map<String, Object> result = new HashMap<>();
        result.put("success", success);
        result.put("liked", true);
        result.put("count", count);

        return Result.success(result);
    }

    /**
     * 取消点赞
     */
    @DeleteMapping("/cancel")
    public Result<Map<String, Object>> cancelLike(
            @RequestParam Integer userId,
            @RequestParam Integer workId) {

        boolean success = likeService.cancelLike(userId, workId);
        int count = likeService.getLikeCount(workId);

        Map<String, Object> result = new HashMap<>();
        result.put("success", success);
        result.put("liked", false);
        result.put("count", count);

        return Result.success(result);
    }

    /**
     * 检查是否已点赞
     */
    @GetMapping("/status")
    public Result<Map<String, Object>> checkLikeStatus(
            @RequestParam Integer userId,
            @RequestParam Integer workId) {

        boolean liked = likeService.isLiked(userId, workId);
        int count = likeService.getLikeCount(workId);

        Map<String, Object> result = new HashMap<>();
        result.put("liked", liked);
        result.put("count", count);

        return Result.success(result);
    }

    /**
     * 获取作品点赞数量
     */
    @GetMapping("/count")
    public Result<Map<String, Integer>> getLikeCount(@RequestParam Integer workId) {
        int count = likeService.getLikeCount(workId);

        Map<String, Integer> result = new HashMap<>();
        result.put("count", count);

        return Result.success(result);
    }
}
