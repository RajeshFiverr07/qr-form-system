package com.example.qrform.controller;

import com.example.qrform.entity.Form;
import com.example.qrform.service.FormService;
import com.example.qrform.service.QrCodeService;
import com.google.zxing.WriterException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/forms")
@CrossOrigin
public class FormController {

    @Autowired
    private FormService formService;

    @Autowired
    private QrCodeService qrCodeService;

    @Value("${frontend.base.url}")
    private String frontendBaseUrl;

    @PostMapping("/create")
    public Form create(@RequestBody Form form) {
        return formService.createForm(form);
    }

    @GetMapping("/all")
    public List<Form> getAll() {
        return formService.getAllForms();
    }

    @GetMapping("/{id}/qr")
    public ResponseEntity<byte[]> downloadQr(@PathVariable Long id) throws WriterException, IOException {
        Form form = formService.getFormById(id);

        if(form == null) {
            return ResponseEntity.notFound().build();
        }


        String formUrl = frontendBaseUrl+ "/submit-form/" +id;

        byte[] qrImage = qrCodeService.generateQRCode(formUrl, 300, 300);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=form_"+id+"_qr.png")
                .contentType(MediaType.IMAGE_PNG)
                .body(qrImage);
    }

}
