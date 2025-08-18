package com.gjn.service.impl;

import com.gjn.mapper.LikeMapper;
import com.gjn.pojo.Like;
import com.gjn.service.LikeService;
import jakarta.annotation.Resource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * 点赞服务实现类
 */
@Service
public class LikeServiceImpl implements LikeService {

    @Resource
    private LikeMapper likeMapper;

    @Override
    @Transactional
    public boolean like(Integer userId, Integer workId) {
        // 先检查是否已点赞
        if (isLiked(userId, workId)) {
            return false;
        }

        // 执行点赞
        Like like = new Like();
        like.setUserId(userId);
        like.setWorkId(workId);
        return likeMapper.insert(like) > 0;
    }

    @Override
    @Transactional
    public boolean cancelLike(Integer userId, Integer workId) {
        // 执行取消点赞
        return likeMapper.deleteByUserAndWork(userId, workId) > 0;
    }

    @Override
    public boolean isLiked(Integer userId, Integer workId) {
        return likeMapper.countByUserAndWork(userId, workId) > 0;
    }

    @Override
    public int getLikeCount(Integer workId) {
        return likeMapper.countByWorkId(workId);
    }
}
