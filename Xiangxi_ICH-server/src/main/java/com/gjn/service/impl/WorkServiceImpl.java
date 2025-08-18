package com.gjn.service.impl;

import com.gjn.mapper.WorkMapper;
import com.gjn.pojo.Result;
import com.gjn.pojo.Work;
import com.gjn.service.WorkService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class WorkServiceImpl implements WorkService {
    @Autowired
    private WorkMapper workMapper;

    // 从配置文件读取图片存储路径（建议在application.yml中配置）
    @Value("${work.image.storage-path}")
    private String imageStoragePath;

    // 图片访问基础URL（需与静态资源映射配置一致）
    @Value("${work.image.access-url}")
    private String imageAccessUrl;

    @Override
// 增加作品
    public Result add(
            @RequestParam("content") String content,  // 接收文字内容
            @RequestParam("userId") Integer userId,      // 接收用户ID
            @RequestParam(value = "image", required = false) MultipartFile image) {

        // 1. 基础参数校验（避免空值）
        if (content == null || content.trim().isEmpty()) {
            return Result.error("作品内容不能为空");
        }
        if (userId == null || userId <= 0) {
            return Result.error("用户ID无效");
        }

        Work work = new Work();
        work.setContent(content.trim());
        work.setUserId(userId);

        // 2. 处理图片（仅当有图片时）
        if (image != null && !image.isEmpty()) { // 先判断图片是否存在且非空
            try {
                String originalFilename = image.getOriginalFilename();
                if (originalFilename == null || originalFilename.isEmpty()) {
                    return Result.error("图片文件名无效");
                }

                // 处理文件扩展名（避免无扩展名的情况）
                int extIndex = originalFilename.lastIndexOf(".");
                String fileExt = extIndex > 0 ? originalFilename.substring(extIndex) : ""; // 无扩展名则为空

                // 生成唯一文件名
                String filename = UUID.randomUUID().toString() + fileExt;

                // 处理路径拼接（确保目录末尾有分隔符）
                // 方法：用 File.separator 自动适配 Windows(\) 和 Linux(/)
                String fullPath = imageStoragePath.endsWith(File.separator)
                        ? imageStoragePath + filename
                        : imageStoragePath + File.separator + filename;
                File destFile = new File(fullPath);

                // 确保父目录存在（如果路径不存在，先创建目录）
                File parentDir = destFile.getParentFile();
                if (!parentDir.exists()) {
                    parentDir.mkdirs(); // 递归创建目录
                }

                // 保存文件
                image.transferTo(destFile);

                // 生成图片访问URL（确保URL拼接正确）
                String imageUrl = imageAccessUrl.endsWith("/")
                        ? imageAccessUrl + filename
                        : imageAccessUrl + "/" + filename;
                work.setImage(imageUrl);

            } catch (IOException e) {
                // 捕获文件上传异常，返回友好提示
                return Result.error("图片上传失败，请重试");
            } catch (Exception e) {
                // 捕获其他意外异常
                return Result.error("发布失败，请重试");
            }
        } else {
            // 无图片时，设置image为null
            work.setImage(null);
        }

        // 3. 保存作品到数据库
        try {
            workMapper.add(work);
            return Result.success("作品发布成功");
        } catch (Exception e) {
            return Result.error("发布失败，请重试");
        }
    }

    @Override
    //删除某个作品
    public int deleteByIdAndUserId(Integer id, Integer userId) {
        return workMapper.deleteByIdAndUserId(id, userId);
    }

    @Override
    //更新某个作品
    public int update(Work work) {
        return workMapper.update(work);
    }

    @Override
    //查询所有的作品
    public List<Work> selectAll() {
        return workMapper.selectAll();
    }

    @Override
    //查询个人的作品
    public List<Work> selectByUserId(Integer userId) {
        return workMapper.selectByUserId(userId);
    }

    @Override
    //单独查询作品
    public Work selectById(Integer id) {
        return workMapper.selectById(id);
    }
}
