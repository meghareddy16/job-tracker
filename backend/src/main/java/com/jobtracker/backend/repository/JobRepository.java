package com.jobtracker.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jobtracker.backend.model.Job;

public interface JobRepository extends JpaRepository<Job, Long> {
}
