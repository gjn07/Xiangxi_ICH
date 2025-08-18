package com.gjn.service;

import com.gjn.pojo.Result;
import com.gjn.pojo.Work;
import org.apache.ibatis.annotations.Param;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface WorkService {
    //增加作品
    Result add(
            @RequestParam("content") String content,  // 接收文字内容
            @RequestParam("userId") Integer userId,      // 接收用户ID
            @RequestParam(value = "image", required = false) MultipartFile image);
    //删除某个作品
    int deleteByIdAndUserId(Integer id, Integer userId);
    //更新某个作品
    int update(Work work);
    //查询所有的作品
    List<Work> selectAll();
    //查询个人的作品
    List<Work> selectByUserId(Integer userId);
    //单独查询作品
    Work selectById(Integer id);
}
