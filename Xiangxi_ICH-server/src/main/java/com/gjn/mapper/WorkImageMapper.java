package com.gjn.mapper;

import com.gjn.pojo.WorkImage;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Options;

@Mapper
public interface WorkImageMapper {
    /**
     * 新增作品图片
     */
    @Insert("INSERT INTO work_image(work_id, image_url, sort_order) " +
            "VALUES(#{workId}, #{imageUrl}, #{sortOrder})")
    @Options(useGeneratedKeys = true, keyProperty = "id")
    int insert(WorkImage workImage);
}
