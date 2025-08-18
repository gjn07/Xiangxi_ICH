package com.gjn.controller;

import com.gjn.pojo.*;
import com.gjn.service.UserService;
import com.gjn.service.WorkService;
import lombok.Data;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/work")
public class WorkController {
    @Autowired
    private WorkService workService;
    @Autowired
    private UserService userService;

    @PostMapping("/add")
    public Result addWork(
            @RequestParam("content") String content,  // 接收文字内容
            @RequestParam("userId") Integer userId,      // 接收用户ID
            @RequestParam(value = "image") MultipartFile image) {  // 接收图片数组（可选）
        // 调用Service层处理业务逻辑（存储图片+保存作品）
        workService.add(content, userId, image);
        return Result.success("发布成功");
    }

    @GetMapping("/list")
    public Result<List<WorkVO>> list() {
        // 1. 查询所有作品
        List<Work> workList = workService.selectAll();

        // 2. 转换为包含用户信息的WorkVO列表
        List<WorkVO> resultList = workList.stream().map(work -> {
            WorkVO vo = new WorkVO();
            // 设置作品信息
            vo.setId(work.getId());
            vo.setContent(work.getContent());
            vo.setImage(work.getImage());
            vo.setUserId(work.getUserId());

            // 3. 查询并设置用户信息
            User user = userService.findByUserId(work.getUserId()); // 假设UserService有此方法
            if (user != null) {
                vo.setUsername(user.getUsername());
                vo.setUserId(user.getId());
                vo.setAvatar(user.getAvatar());
            }
            return vo;
        }).collect(Collectors.toList());
        return Result.success(resultList);
    }

    @GetMapping("/detail")
    public Result<List<Work>> detail(Integer userId) {
        List<Work> list = workService.selectByUserId(userId);
        return Result.success(list);
    }

    // 内部类：用于返回给前端的视图对象
    @Data
    public static class WorkVO {
        private Integer id;
        private String content;
        private String image;
        // 其他作品字段...

        // 用户相关字段
        private Integer userId;
        private String username;
        private String avatar;
    }
}