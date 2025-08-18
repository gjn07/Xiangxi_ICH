package com.gjn.mapper;

import com.gjn.pojo.Like;
import org.apache.ibatis.annotations.*;

/**
 * 点赞数据访问层
 */
@Mapper
public interface LikeMapper {

    /**
     * 新增点赞记录
     */
    @Insert("INSERT INTO `like`(user_id, work_id, create_time) VALUES(#{userId}, #{workId}, NOW())")
    @Options(useGeneratedKeys = true, keyProperty = "id")
    int insert(Like like);

    /**
     * 根据用户ID和作品ID删除点赞记录
     */
    @Delete("DELETE FROM `like` WHERE user_id = #{userId} AND work_id = #{workId}")
    int deleteByUserAndWork(@Param("userId") Integer userId, @Param("workId") Integer workId);

    /**
     * 查询用户是否已点赞该作品
     */
    @Select("SELECT COUNT(1) FROM `like` WHERE user_id = #{userId} AND work_id = #{workId}")
    int countByUserAndWork(@Param("userId") Integer userId, @Param("workId") Integer workId);

    /**
     * 根据作品ID查询点赞数量
     */
    @Select("SELECT COUNT(1) FROM `like` WHERE work_id = #{workId}")
    int countByWorkId(@Param("workId") Integer workId);
}
