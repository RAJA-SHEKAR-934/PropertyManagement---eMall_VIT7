package com.emall.modules.complaint.repository;

import com.emall.modules.complaint.entity.ComplaintComment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ComplaintCommentRepository extends JpaRepository<ComplaintComment, Long> {
}
