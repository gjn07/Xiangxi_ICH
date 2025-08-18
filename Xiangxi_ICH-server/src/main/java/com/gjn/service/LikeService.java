package com.gjn.service;

/**
 * 点赞服务接口
 */
public interface LikeService {

    /**
     * 点赞
     * @param userId 用户ID
     * @param workId 作品ID
     * @return 是否点赞成功
     */
    boolean like(Integer userId, Integer workId);

    /**
     * 取消点赞
     * @param userId 用户ID
     * @param workId 作品ID
     * @return 是否取消成功
     */
    boolean cancelLike(Integer userId, Integer workId);

    /**
     * 检查用户是否已点赞
     * @param userId 用户ID
     * @param workId 作品ID
     * @return 是否已点赞
     */
    boolean isLiked(Integer userId, Integer workId);

    /**
     * 获取作品的点赞数量
     * @param workId 作品ID
     * @return 点赞数量
     */
    int getLikeCount(Integer workId);
}
