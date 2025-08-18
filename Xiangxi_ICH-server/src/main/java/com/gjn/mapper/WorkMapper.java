package com.gjn.mapper;

import com.gjn.pojo.Work;
import org.apache.ibatis.annotations.*;

import java.util.List;

@Mapper
public interface WorkMapper {
    /**
     * 增加作品
     */
    @Insert("INSERT INTO work (user_id, content, image) VALUES (#{userId}, #{content}, #{image})")
    @Options(useGeneratedKeys = true, keyProperty = "id") // 自动生成主键并回显到id字段
    void add(Work work);

    /**
     * 删除某个作品（带权限校验，只能删除自己的作品）
     */
    @Delete("DELETE FROM work WHERE id = #{id} AND user_id = #{userId}")
    int deleteByIdAndUserId(@Param("id") Integer id, @Param("userId") Integer userId);

    /**
     * 更新某个作品（带权限校验）
     */
    @Update("<script>" +
            "UPDATE work SET " +
            "<if test='content != null'>content = #{content},</if>" +
            "<if test='coverUrl != null'>cover_url = #{coverUrl},</if>" +
            "<if test='isSelected != null'>is_selected = #{isSelected},</if>" +
            "<if test='selectedTime != null'>selected_time = #{selectedTime},</if>" +
            "<if test='viewCount != null'>view_count = #{viewCount},</if>" +
            "update_time = CURRENT_TIMESTAMP " +
            "WHERE id = #{id} AND user_id = #{userId}" +
            "</script>")
    int update(Work work);

    /**
     * 查询个人的作品
     */
    @Select("SELECT * FROM work WHERE user_id = #{userId} ORDER BY create_time DESC")
    List<Work> selectByUserId(Integer userId);

    /**
     * 查询所有的作品
     */
    @Select("SELECT * FROM work ORDER BY update_time DESC")
    List<Work> selectAll();

    /**
     * 单独查询作品（用于权限校验等场景）
     */
    @Select("SELECT * FROM work WHERE id = #{id}")
    Work selectById(Integer id);
}
