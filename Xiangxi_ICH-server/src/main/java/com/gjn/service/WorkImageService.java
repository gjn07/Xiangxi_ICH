package com.gjn.service;

import com.gjn.pojo.Result;
import com.gjn.pojo.WorkImage;

public interface WorkImageService {
    /**
     * 新增作品图片
     */
    Result save(WorkImage workImage);
}
