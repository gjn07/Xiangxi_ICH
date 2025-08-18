package com.gjn.service.impl;

import com.gjn.pojo.Result;
import com.gjn.pojo.WorkImage;
import com.gjn.service.WorkImageService;

public class WorkImageServiceImpl implements WorkImageService {
    /**
     * 新增作品图片
     */
    public Result save(WorkImage workImage) {
        return Result.success(workImage);
    }
}
