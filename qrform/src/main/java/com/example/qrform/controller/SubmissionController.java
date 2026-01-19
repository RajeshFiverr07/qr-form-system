package com.example.qrform.controller;

import com.example.qrform.entity.Submission;
import com.example.qrform.repository.SubmissionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/submit")
@CrossOrigin("http://localhost:3000")
public class SubmissionController {
    @Autowired
    private SubmissionRepository repo;

    @PostMapping
    public Submission submit(@RequestBody Submission s) {
        return repo.save(s);
    }

    @GetMapping("/{formId}")
    public List<Submission> get(@PathVariable Long formId) {
        return repo.findByFormId(formId);
    }

}
